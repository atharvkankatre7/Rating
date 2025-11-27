import pool from '../config/database';

export interface Rating {
  id: number;
  user_id: number;
  store_id: number;
  rating: number;
  created_at: Date;
  updated_at: Date;
}

export interface RatingWithUser extends Rating {
  user_name: string;
  user_email: string;
}

export class RatingModel {
  static async create(ratingData: Omit<Rating, 'id' | 'created_at' | 'updated_at'>): Promise<Rating> {
    const result = await pool.query(
      `INSERT INTO ratings (user_id, store_id, rating)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [ratingData.user_id, ratingData.store_id, ratingData.rating]
    );
    
    return result.rows[0];
  }

  static async update(userId: number, storeId: number, rating: number): Promise<Rating> {
    const result = await pool.query(
      `UPDATE ratings 
       SET rating = $1
       WHERE user_id = $2 AND store_id = $3
       RETURNING *`,
      [rating, userId, storeId]
    );
    
    return result.rows[0];
  }

  static async findByUserAndStore(userId: number, storeId: number): Promise<Rating | null> {
    const result = await pool.query(
      'SELECT * FROM ratings WHERE user_id = $1 AND store_id = $2',
      [userId, storeId]
    );
    
    return result.rows[0] || null;
  }

  static async findByStore(storeId: number): Promise<RatingWithUser[]> {
    const result = await pool.query(
      `SELECT 
        r.*,
        u.name as user_name,
        u.email as user_email
       FROM ratings r
       JOIN users u ON r.user_id = u.id
       WHERE r.store_id = $1
       ORDER BY r.created_at DESC`,
      [storeId]
    );
    
    return result.rows;
  }

  static async getAverageRating(storeId: number): Promise<number> {
    const result = await pool.query(
      'SELECT COALESCE(AVG(rating), 0) as average FROM ratings WHERE store_id = $1',
      [storeId]
    );
    
    return parseFloat(result.rows[0].average);
  }

  static async count(): Promise<number> {
    const result = await pool.query('SELECT COUNT(*) as count FROM ratings');
    return parseInt(result.rows[0].count);
  }

  static async delete(id: number): Promise<void> {
    await pool.query('DELETE FROM ratings WHERE id = $1', [id]);
  }
}

