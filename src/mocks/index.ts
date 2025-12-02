import { Types } from 'mongoose';
import { Restaurant } from '../app/database/schemas/restaurant.schema';
import { Reservation } from '../app/database/schemas/reservation.schema';
import {
  CreateRestaurantInput,
  CreateReservationInput,
} from '../app/graphql/inputs';

export const mockRestaurant: Restaurant = {
  _id: new Types.ObjectId('507f1f77bcf86cd799439011'),
  name: 'Test Restaurant',
  openHour: '09:00',
  closeHour: '22:00',
} as Restaurant;

export const mockReservation: Reservation = {
  _id: new Types.ObjectId('507f1f77bcf86cd799439012'),
  restaurantId: new Types.ObjectId('507f1f77bcf86cd799439011'),
  guestName: 'John Doe',
  date: new Date('2024-12-03T12:00:00Z'),
} as Reservation;

export const mockCreateRestaurantInput: CreateRestaurantInput = {
  name: 'Test Restaurant',
  openHour: '09:00',
  closeHour: '22:00',
};

export const mockCreateReservationInput: CreateReservationInput = {
  restaurantId: '507f1f77bcf86cd799439011',
  guestName: 'John Doe',
  date: '2024-12-03T12:00:00Z',
};

export const mockRestaurantRepository = {
  create: jest.fn(),
  findOne: jest.fn(),
  find: jest.fn(),
  findOneAndUpdate: jest.fn(),
  deleteByProperty: jest.fn(),
};

export const mockReservationRepository = {
  create: jest.fn(),
  find: jest.fn(),
  count: jest.fn(),
};

export const resetAllMocks = () => {
  Object.values(mockRestaurantRepository).forEach((mock) => mock.mockReset());
  Object.values(mockReservationRepository).forEach((mock) => mock.mockReset());
};
