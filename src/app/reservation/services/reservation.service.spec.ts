import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException, BadRequestException } from '@nestjs/common';
import { ReservationService } from './reservation.service';
import { ReservationRepository } from '../../database/repositories/reservation.repository';
import { RestaurantRepository } from '../../database/repositories/restaurant.repository';
import { convertToTimezone } from '../utils';
import {
  mockRestaurant,
  mockReservation,
  mockCreateReservationInput,
  mockRestaurantRepository,
  mockReservationRepository,
  resetAllMocks,
} from '../../../mocks';

jest.mock('../utils', () => ({
  convertToTimezone: jest.fn(),
}));

describe('ReservationService', () => {
  let service: ReservationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ReservationService,
        {
          provide: ReservationRepository,
          useValue: mockReservationRepository,
        },
        {
          provide: RestaurantRepository,
          useValue: mockRestaurantRepository,
        },
      ],
    }).compile();

    service = module.get<ReservationService>(ReservationService);
  });

  afterEach(() => {
    resetAllMocks();
  });

  describe('createReservation', () => {
    it('should create a reservation successfully', async () => {
      const mockDate = new Date('2024-12-03T12:00:00Z');

      mockRestaurantRepository.findOne.mockResolvedValue(mockRestaurant);
      (convertToTimezone as jest.Mock).mockReturnValue({
        fullDate: mockDate,
        hoursMinutes: '12:00',
      });
      mockReservationRepository.create.mockResolvedValue(mockReservation);

      const result = await service.createReservation(
        mockCreateReservationInput,
      );

      expect(mockRestaurantRepository.findOne).toHaveBeenCalledWith({
        _id: mockCreateReservationInput.restaurantId,
      });
      expect(convertToTimezone).toHaveBeenCalled();
      expect(mockReservationRepository.create).toHaveBeenCalled();
      expect(result).toEqual(mockReservation);
    });

    it('should throw NotFoundException when restaurant not found', async () => {
      mockRestaurantRepository.findOne.mockResolvedValue(null);

      await expect(
        service.createReservation(mockCreateReservationInput),
      ).rejects.toThrow(
        new NotFoundException(
          `Restaurant with ID ${mockCreateReservationInput.restaurantId} not found`,
        ),
      );
    });

    it('should throw BadRequestException when reservation time is outside restaurant hours', async () => {
      mockRestaurantRepository.findOne.mockResolvedValue(mockRestaurant);
      (convertToTimezone as jest.Mock).mockReturnValue({
        fullDate: new Date('2024-12-03T08:00:00Z'),
        hoursMinutes: '08:00',
      });

      await expect(
        service.createReservation(mockCreateReservationInput),
      ).rejects.toThrow(BadRequestException);
    });

    it('should throw BadRequestException when reservation time is after closing hours', async () => {
      mockRestaurantRepository.findOne.mockResolvedValue(mockRestaurant);
      (convertToTimezone as jest.Mock).mockReturnValue({
        fullDate: new Date('2024-12-03T23:00:00Z'),
        hoursMinutes: '23:00',
      });

      await expect(
        service.createReservation(mockCreateReservationInput),
      ).rejects.toThrow(BadRequestException);
    });
  });

  describe('getReservationsByRestaurantId', () => {
    it('should return reservations for a restaurant', async () => {
      const restaurantId = '507f1f77bcf86cd799439011';
      const reservations = [mockReservation];

      mockReservationRepository.find.mockResolvedValue(reservations);

      const result = await service.getReservationsByRestaurantId(restaurantId);

      expect(mockReservationRepository.find).toHaveBeenCalledWith({
        restaurantId: restaurantId,
      });
      expect(result).toEqual(reservations);
    });
  });

  describe('getReservationCountByRestaurantId', () => {
    it('should return reservation count for a restaurant', async () => {
      const restaurantId = '507f1f77bcf86cd799439011';
      const count = 5;

      mockReservationRepository.count.mockResolvedValue(count);

      const result =
        await service.getReservationCountByRestaurantId(restaurantId);

      expect(mockReservationRepository.count).toHaveBeenCalledWith({
        restaurantId: restaurantId,
      });
      expect(result).toBe(count);
    });
  });
});
