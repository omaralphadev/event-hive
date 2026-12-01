export interface eventCreateType {
  title: string;
  description: string;
  category: string;
  date: string;
  location: string;
  total_seats: number;
  available_seats: number;
  price: number;
  organizer_id: number;
}

export type EventOutpuAsId = {
    id: number;
    title: string;
    description: string;
    category: string;
    date: Date;
    location: string;
    total_seats: number;
    available_seats: number;
    price: string;
    organizer_id: number;
    created_at: Date;
    updated_at: Date;
    organizer: {
        id: number;
        name: string;
        email: string;
    };
};

export type TEventResponse = {
    id: number;
    title: string;
    description: string;
    category: string;
    date: Date;
    location: string;
    total_seats: number;
    available_seats: number;
    price: string;
    organizer_id: number;
    organizer: {
        id: number;
        name: string;
        email: string;
    };
    created_at: Date;
    updated_at: Date;
};

export type TUpdateEvent = {
  title?: string;
  description?: string;
  category?: string;
  date?: Date;
  location?: string;
  total_seats?: number;
  available_seats?:number;
  price?: number;
};