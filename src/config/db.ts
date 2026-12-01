import {Pool} from 'pg';
import {config} from './env'
import { AppError } from '../error/appError';

//Database configuration
// export const pool = new Pool({
//   host: process.env.DB_HOST,
//   port: Number(process.env.DB_PORT),
//   user: process.env.DB_USER,
//   password: process.env.DB_PASSWORD,
//   database: process.env.DB_NAME,
// });

//Database configuration
export const pool = new Pool({
    connectionString: config.databaseUrl
});

export const initDB = async () => {
    try {
        await pool.query(`
            DO $$ BEGIN
                CREATE TYPE user_role AS ENUM ('attendee', 'organizer');
            EXCEPTION
                WHEN duplicate_object THEN NULL;
            END $$;

            DO $$ BEGIN
                CREATE TYPE booking_status AS ENUM ('confirmed', 'cancelled');
            EXCEPTION
                WHEN duplicate_object THEN NULL;
            END $$;

            CREATE TABLE IF NOT EXISTS users(
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            email VARCHAR(255) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,
            role user_role NOT NULL DEFAULT 'attendee',

            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW(),

            UNIQUE(id, role)
            );

            CREATE TABLE IF NOT EXISTS events(   
            id SERIAL PRIMARY KEY,
            title VARCHAR(255) NOT NULL,
            description TEXT NOT NULL,
            category VARCHAR(255) NOT NULL,
            date DATE NOT NULL,
            location VARCHAR(255) NOT NULL,
            total_seats INT CHECK(total_seats > 0) NOT NULL,
            available_seats INT CHECK(available_seats >= 0) NOT NULL,
            price NUMERIC(10,2) CHECK(price >= 0) NOT NULL,
            organizer_id INT NOT NULL,
            organizer_role user_role NOT NULL DEFAULT 'organizer' CHECK(organizer_role = 'organizer'),
            FOREIGN KEY(organizer_id, organizer_role) REFERENCES users(id, role) ON DELETE CASCADE,

            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
            );

            CREATE TABLE IF NOT EXISTS bookings(
            
            id SERIAL PRIMARY KEY,
            event_id INT NOT NULL REFERENCES events(id) ON DELETE CASCADE,

            attendee_id INT NOT NULL,
            attendee_role user_role NOT NULL DEFAULT 'attendee' CHECK(attendee_role = 'attendee'),
            FOREIGN KEY(attendee_id, attendee_role) REFERENCES users(id, role) ON DELETE CASCADE,
            tickets_booked INT CHECK(tickets_booked > 0) NOT NULL,
            total_price NUMERIC(10,2) NOT NULL,
            status booking_status NOT NULL DEFAULT 'confirmed',

            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
            );
        `);
        console.log("Database initiated");
    } catch (error) {
        console.error("Database initialization error:", error);
        throw new AppError("Error at initiating database", 500);
    }
}




pool.on("error", (err) => {
    console.log("Database error: ", err);
})


