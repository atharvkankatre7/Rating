import { Response } from 'express';
import { UserModel } from '../models/User';
import { StoreModel } from '../models/Store';
import { RatingModel } from '../models/Rating';
import { AuthRequest } from '../middleware/auth';

export class AdminController {
  static async getDashboard(req: AuthRequest, res: Response) {
    try {
      const totalUsers = await UserModel.count();
      const totalStores = await StoreModel.count();
      const totalRatings = await RatingModel.count();

      res.json({
        totalUsers,
        totalStores,
        totalRatings
      });
    } catch (error) {
      console.error('Dashboard error:', error);
      res.status(500).json({ message: 'Error fetching dashboard data' });
    }
  }

  static async getUsers(req: AuthRequest, res: Response) {
    try {
      const { role, search, sortBy = 'created_at', sortOrder = 'DESC' } = req.query;

      let users = await UserModel.findAll({
        role: role as string,
        search: search as string
      });

      // Get store ratings for store owners
      for (let i = 0; i < users.length; i++) {
        if (users[i].role === 'store_owner') {
          const store = await StoreModel.findByOwnerId(users[i].id);
          if (store) {
            const avgRating = await RatingModel.getAverageRating(store.id);
            (users[i] as any).rating = avgRating;
            (users[i] as any).storeId = store.id;
          }
        }
      }

      // Sorting
      if (sortBy) {
        users.sort((a, b) => {
          const aVal = (a as any)[sortBy as string];
          const bVal = (b as any)[sortBy as string];
          
          if (sortOrder === 'ASC') {
            return aVal > bVal ? 1 : -1;
          } else {
            return aVal < bVal ? 1 : -1;
          }
        });
      }

      res.json(users);
    } catch (error) {
      console.error('Get users error:', error);
      res.status(500).json({ message: 'Error fetching users' });
    }
  }

  static async createUser(req: AuthRequest, res: Response) {
    try {
      const { name, email, password, address, role } = req.body;

      // Check if user already exists
      const existingUser = await UserModel.findByEmail(email);
      if (existingUser) {
        return res.status(400).json({ message: 'User with this email already exists' });
      }

      const user = await UserModel.create({
        name,
        email,
        password,
        address,
        role
      });

      // If creating a store owner, also create a store
      if (role === 'store_owner') {
        await StoreModel.create({
          name,
          email,
          address,
          owner_id: user.id
        });
      }

      res.status(201).json({
        message: 'User created successfully',
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          address: user.address,
          role: user.role
        }
      });
    } catch (error) {
      console.error('Create user error:', error);
      res.status(500).json({ message: 'Error creating user' });
    }
  }

  static async getUser(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const user = await UserModel.findById(parseInt(id));

      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      const userResponse: any = {
        id: user.id,
        name: user.name,
        email: user.email,
        address: user.address,
        role: user.role
      };

      // If store owner, include rating
      if (user.role === 'store_owner') {
        const store = await StoreModel.findByOwnerId(user.id);
        if (store) {
          const avgRating = await RatingModel.getAverageRating(store.id);
          userResponse.rating = avgRating;
          userResponse.storeId = store.id;
        }
      }

      res.json(userResponse);
    } catch (error) {
      console.error('Get user error:', error);
      res.status(500).json({ message: 'Error fetching user' });
    }
  }

  static async getStores(req: AuthRequest, res: Response) {
    try {
      const { search, sortBy = 'created_at', sortOrder = 'DESC' } = req.query;

      let stores = await StoreModel.findAll({
        search: search as string
      });

      // Sorting
      if (sortBy) {
        stores.sort((a, b) => {
          const aVal = (a as any)[sortBy as string];
          const bVal = (b as any)[sortBy as string];
          
          if (sortOrder === 'ASC') {
            return aVal > bVal ? 1 : -1;
          } else {
            return aVal < bVal ? 1 : -1;
          }
        });
      }

      res.json(stores);
    } catch (error) {
      console.error('Get stores error:', error);
      res.status(500).json({ message: 'Error fetching stores' });
    }
  }

  static async createStore(req: AuthRequest, res: Response) {
    try {
      const { name, email, address, ownerId } = req.body;

      // Verify owner exists and is a store owner
      if (ownerId) {
        const owner = await UserModel.findById(ownerId);
        if (!owner) {
          return res.status(404).json({ message: 'Owner user not found' });
        }
        if (owner.role !== 'store_owner') {
          await UserModel.updateRole(ownerId, 'store_owner');
        }
        const existingOwnerStore = await StoreModel.findByOwnerId(ownerId);
        if (existingOwnerStore) {
          return res.status(400).json({ message: 'Owner already has an assigned store' });
        }
      }

      const store = await StoreModel.create({
        name,
        email,
        address,
        owner_id: ownerId || null
      });

      res.status(201).json({
        message: 'Store created successfully',
        store
      });
    } catch (error) {
      console.error('Create store error:', error);
      res.status(500).json({ message: 'Error creating store' });
    }
  }

  static async deleteUser(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      await UserModel.delete(parseInt(id));
      res.json({ message: 'User deleted successfully' });
    } catch (error) {
      console.error('Delete user error:', error);
      res.status(500).json({ message: 'Error deleting user' });
    }
  }

  static async deleteStore(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      await StoreModel.delete(parseInt(id));
      res.json({ message: 'Store deleted successfully' });
    } catch (error) {
      console.error('Delete store error:', error);
      res.status(500).json({ message: 'Error deleting store' });
    }
  }
}

