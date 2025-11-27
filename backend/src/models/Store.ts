import pool from '../config/database';

export interface Store {
  id: number;
  name: string;
  email: string;
  address: string;
  owner_id: number;
  created_at: Date;
  updated_at: Date;
}

export interface StoreWithRating extends Store {
  average_rating: number;
  total_ratings: number;
  user_rating?: number;
}

export class StoreModel {
  static async create(storeData: Omit<Store, 'id' | 'created_at' | 'updated_at'>): Promise<Store> {
    const result = await pool.query(
      `INSERT INTO stores (name, email, address, owner_id)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [storeData.name, storeData.email, storeData.address, storeData.owner_id]
    );
    
    return result.rows[0];
  }

  static async findById(id: number): Promise<Store | null> {
    const result = await pool.query(
      'SELECT * FROM stores WHERE id = $1',
      [id]
    );
    
    return result.rows[0] || null;
  }

  static async findByOwnerId(ownerId: number): Promise<Store | null> {
    const result = await pool.query(
      'SELECT * FROM stores WHERE owner_id = $1',
      [ownerId]
    );
    
    return result.rows[0] || null;
  }

  static async findAll(filters?: { search?: string }): Promise<StoreWithRating[]> {
    let query = `
      SELECT 
        s.*,
        COALESCE(AVG(r.rating), 0) as average_rating,
        COUNT(r.id) as total_ratings
      FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id
      WHERE 1=1
    `;
    const params: any[] = [];
    let paramCount = 1;

    if (filters?.search) {
      query += ` AND (s.name ILIKE $${paramCount} OR s.address ILIKE $${paramCount})`;
      params.push(`%${filters.search}%`);
      paramCount++;
    }

    query += ` GROUP BY s.id ORDER BY s.created_at DESC`;

    const result = await pool.query(query, params);
    return result.rows.map(row => ({
      ...row,
      average_rating: parseFloat(row.average_rating)
    }));
  }

  static async findAllWithUserRating(userId: number, filters?: { search?: string }): Promise<StoreWithRating[]> {
    let query = `
      SELECT 
        s.*,
        COALESCE(AVG(r.rating), 0) as average_rating,
        COUNT(r.id) as total_ratings,
        ur.rating as user_rating
      FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id
      LEFT JOIN ratings ur ON s.id = ur.store_id AND ur.user_id = $1
      WHERE 1=1
    `;
    const params: any[] = [userId];
    let paramCount = 2;

    if (filters?.search) {
      query += ` AND (s.name ILIKE $${paramCount} OR s.address ILIKE $${paramCount})`;
      params.push(`%${filters.search}%`);
      paramCount++;
    }

    query += ` GROUP BY s.id, ur.rating ORDER BY s.created_at DESC`;

    const result = await pool.query(query, params);
    return result.rows.map(row => ({
      ...row,
      average_rating: parseFloat(row.average_rating)
    }));
  }

  static async count(): Promise<number> {
    const result = await pool.query('SELECT COUNT(*) as count FROM stores');
    return parseInt(result.rows[0].count);
  }

  static async delete(id: number): Promise<void> {
    await pool.query('DELETE FROM stores WHERE id = $1', [id]);
  }
}

