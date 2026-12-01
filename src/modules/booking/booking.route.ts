import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware";
import { bookEventController, cancelBookingByIdController, getBookedEvenController } from "./booking.controller";



const router = Router();


router.post('/', authMiddleware, bookEventController);
router.get('/', authMiddleware, getBookedEvenController);
router.patch('/:id/cancel', authMiddleware, cancelBookingByIdController);



export default router;