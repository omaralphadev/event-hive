import { Request, Response } from 'express';
import { createEvent, deleteEventById, getAllEvent, getEventById, updateEventById } from './event.service';
import { sendResponse } from "../../utils/sendResponse";
import { AppError } from "../../error/appError";
import { eventCreateType } from "../../types/event.types";
import { eventIdSchema } from './event.validation';

export const createEventController = async (req: Request, res: Response) => {
  const user = req.user;
  if (user?.role != "organizer") {
    throw new AppError("caller is not an organizer", 403);
  }

  const eventControllerPayload: eventCreateType = {
    ...req.body,
    organizer_id: user.id,
    available_seats: req.body.total_seats,
  };

  const result = await createEvent(eventControllerPayload);
  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "Event created successfully",
    data: result,
  });
};



export const getAllEventController =async (req: Request, res: Response) => {
    const { search } = req.query;
    const searchQuery = typeof search === 'string' ? search : undefined;

    const result = await getAllEvent(searchQuery);


    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Events retrieved successfully",
        data: result ?? []
    });
}


export const getEventByIdController = async (req: Request, res: Response) => {
    const inputId = eventIdSchema.safeParse(req.params);

    if(!inputId.success){
        sendResponse(res,{
            statusCode: 400,
            success: false,
            message: "invalid id"
        })
    }

    const result = await getEventById(inputId.data?.id as number);

    if(result){

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Event retrieved successfully",
        data: result
    });
}
}


export const updateEventByIdController = async (req: Request, res: Response) => {
    const inputId = eventIdSchema.safeParse(req.params);

    if(!inputId.success){
        sendResponse(res, {
            statusCode: 400,
            success: false,
            message: "invalid id"
        });
    }
    const reqBody = req.body;

    const result = await updateEventById(inputId.data?.id as number, req.user?.id as number, reqBody);

    sendResponse(res, {
        statusCode: 200,
        success:true,
        message: "Event updated successfully",
        data: result
    });

}


export const deleteEventByIdController = async (req: Request, res: Response) => {
    const inputId = eventIdSchema.safeParse(req.params);

    if(!inputId.success){
        sendResponse(res, {
            statusCode: 400,
            success: false,
            message: "invalid id"
        });
    }
    
    const result = await deleteEventById(inputId.data?.id as number, req.user?.id as number);

    console.log("controller passed");

    sendResponse(res, {
        statusCode: 200,
        success:true,
        message: "Event delete successfully",
        data: result ?? null,
    });

}