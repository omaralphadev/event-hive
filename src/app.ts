import express, {Express} from 'express'
import { globalErrorHandler } from './middleware/globalErrorHandler';
import authRouter from './modules/auth/auth.route'
import eventRouter from './modules/event/event.route'
import bookingRouter from './modules/booking/booking.route'
import cookieParser from 'cookie-parser';

const app: Express = express();

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded())


app.use('/api/v1/user', authRouter);
app.use('/api/v1/events', eventRouter);
app.use('/api/v1/bookings', bookingRouter);



app.use(globalErrorHandler);
export default app;