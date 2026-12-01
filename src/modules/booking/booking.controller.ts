import { Request, Response } from "express";
import { bookEvent, cancelBookingById, getBookedEvent } from "./booking.service";
import { bookingEventSchema, bookingIdSchema } from "./booking.validation";
import { sendResponse } from "../../utils/sendResponse";
import { BookingRequest } from "../../types/booking.types";

export const bookEventController = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  const inputData = bookingEventSchema.safeParse(req.body);
  if (!inputData.success) {
    sendResponse(res, {
      statusCode: 400,
      success: false,
      message: "validation failure",
    });
  }
  if (inputData.success) {
    const reqBody: BookingRequest = {
      event_id: inputData.data?.event_id,
      tickets_booked: inputData.data?.tickets_booked,
    };
    const result = await bookEvent(reqBody, userId as number);
    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Tickets booked successfully",
      data: result,
    });
  }
};

export const getBookedEvenController = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  const result = await getBookedEvent(userId as number);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Bookings retrieved successfully",
    data: result,
  });
};


export const cancelBookingByIdController = async (req: Request, res: Response) => {
    const inputId = bookingIdSchema.safeParse(req.params);

    if(!inputId.success){
        sendResponse(res,{
            statusCode: 400,
            success: false,
            message: "invalid id"
        })
    }

    const result = await cancelBookingById(inputId.data?.id as number, req.user?.id as number);

    if(result){

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Event cancelled successfully",
        data: result
    });
}
}

