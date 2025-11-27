import { Response } from 'express';
import { StoreModel } from '../models/Store';
import { RatingModel } from '../models/Rating';
import { AuthRequest } from '../middleware/auth';

export class UserController {
  static async getStores(req: AuthRequest, res: Response) {
    try {
      const { search, sortBy = 'created_at', sortOrder = 'DESC' } = req.query;
      const userId = req.user!.id;

      let stores = await StoreModel.findAllWithUserRating(userId, {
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

  static async submitRating(req: AuthRequest, res: Response) {
    try {
      const { storeId, rating } = req.body;
      const userId = req.user!.id;

      // Check if store exists
      const store = await StoreModel.findById(storeId);
      if (!store) {
        return res.status(404).json({ message: 'Store not found' });
      }

      // Check if rating already exists
      const existingRating = await RatingModel.findByUserAndStore(userId, storeId);
      
      let ratingRecord;
      if (existingRating) {
        // Update existing rating
        ratingRecord = await RatingModel.update(userId, storeId, rating);
        res.json({
          message: 'Rating updated successfully',
          rating: ratingRecord
        });
      } else {
        // Create new rating
        ratingRecord = await RatingModel.create({
          user_id: userId,
          store_id: storeId,
          rating
        });
        res.status(201).json({
          message: 'Rating submitted successfully',
          rating: ratingRecord
        });
      }
    } catch (error) {
      console.error('Submit rating error:', error);
      res.status(500).json({ message: 'Error submitting rating' });
    }
  }

  static async getUserRating(req: AuthRequest, res: Response) {
    try {
      const { storeId } = req.params;
      const userId = req.user!.id;

      const rating = await RatingModel.findByUserAndStore(userId, parseInt(storeId));
      
      if (!rating) {
        return res.status(404).json({ message: 'No rating found' });
      }

      res.json(rating);
    } catch (error) {
      console.error('Get user rating error:', error);
      res.status(500).json({ message: 'Error fetching rating' });
    }
  }
}

