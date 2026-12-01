export interface BookingRequest {
    event_id: number,
    tickets_booked: number,
}


export type TBookingResponse = {
  id: number;
  tickets_booked: number;
  total_price: string;
  status: "confirmed" | "cancelled";
  created_at: string;
  event: {
    id: number;
    title: string;
    date: string;
    location: string;
  };
};
