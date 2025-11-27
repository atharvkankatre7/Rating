import { Response } from 'express';
import { StoreModel } from '../models/Store';
import { RatingModel } from '../models/Rating';
import { AuthRequest } from '../middleware/auth';

export class StoreOwnerController {
  static async getDashboard(req: AuthRequest, res: Response) {
    try {
      const ownerId = req.user!.id;

      // Find store for this owner
      const store = await StoreModel.findByOwnerId(ownerId);
      
      if (!store) {
        return res.status(404).json({ message: 'No store found for this owner' });
      }

      // Get ratings for this store
      const ratings = await RatingModel.findByStore(store.id);
      const averageRating = await RatingModel.getAverageRating(store.id);

      res.json({
        store: {
          id: store.id,
          name: store.name,
          email: store.email,
          address: store.address
        },
        averageRating,
        totalRatings: ratings.length,
        ratings: ratings.map(r => ({
          id: r.id,
          rating: r.rating,
          userName: r.user_name,
          userEmail: r.user_email,
          createdAt: r.created_at
        }))
      });
    } catch (error) {
      console.error('Dashboard error:', error);
      res.status(500).json({ message: 'Error fetching dashboard data' });
    }
  }

  static async getRatings(req: AuthRequest, res: Response) {
    try {
      const ownerId = req.user!.id;
      const { sortBy = 'created_at', sortOrder = 'DESC' } = req.query;

      const store = await StoreModel.findByOwnerId(ownerId);
      
      if (!store) {
        return res.status(404).json({ message: 'No store found for this owner' });
      }

      let ratings = await RatingModel.findByStore(store.id);

      // Sorting
      if (sortBy) {
        ratings.sort((a, b) => {
          const aVal = (a as any)[sortBy as string];
          const bVal = (b as any)[sortBy as string];
          
          if (sortOrder === 'ASC') {
            return aVal > bVal ? 1 : -1;
          } else {
            return aVal < bVal ? 1 : -1;
          }
        });
      }

      res.json(ratings);
    } catch (error) {
      console.error('Get ratings error:', error);
      res.status(500).json({ message: 'Error fetching ratings' });
    }
  }
}

