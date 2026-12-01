import { Router } from "express";
import { createEventController, deleteEventByIdController, getAllEventController, getEventByIdController, updateEventByIdController } from "./event.controller";
import { validateRequest } from "../../middleware/requestValidation";
import { createEventRequestSchema } from "./event.validation";
import { authMiddleware } from "../../middleware/auth.middleware";

const router = Router();


router.post('/', validateRequest(createEventRequestSchema), authMiddleware ,createEventController);
router.get('/', getAllEventController);
router.get('/:id', getEventByIdController);
router.patch('/:id', authMiddleware, updateEventByIdController);
router.delete('/:id', authMiddleware, deleteEventByIdController);


export default router;