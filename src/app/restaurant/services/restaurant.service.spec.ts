import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { Types } from 'mongoose';
import { RestaurantService } from './restaurant.service';
import { RestaurantRepository } from '../../database/repositories/restaurant.repository';
import {
  mockRestaurant,
  mockCreateRestaurantInput,
  mockRestaurantRepository,
  resetAllMocks,
} from '../../../mocks';

describe('RestaurantService', () => {
  let service: RestaurantService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RestaurantService,
        {
          provide: RestaurantRepository,
          useValue: mockRestaurantRepository,
        },
      ],
    }).compile();

    service = module.get<RestaurantService>(RestaurantService);
  });

  afterEach(() => {
    resetAllMocks();
  });

  describe('createRestaurant', () => {
    it('should create a restaurant successfully', async () => {
      mockRestaurantRepository.create.mockResolvedValue(mockRestaurant);

      const result = await service.createRestaurant(mockCreateRestaurantInput);

      expect(mockRestaurantRepository.create).toHaveBeenCalledWith(
        mockCreateRestaurantInput,
      );
      expect(result).toEqual(mockRestaurant);
    });
  });

  describe('getRestaurant', () => {
    it('should return a restaurant when found', async () => {
      const restaurantId = '507f1f77bcf86cd799439011';
      mockRestaurantRepository.findOne.mockResolvedValue(mockRestaurant);

      const result = await service.getRestaurant(restaurantId);

      expect(mockRestaurantRepository.findOne).toHaveBeenCalledWith({
        _id: restaurantId,
      });
      expect(result).toEqual(mockRestaurant);
    });

    it('should throw NotFoundException when restaurant not found', async () => {
      const restaurantId = '507f1f77bcf86cd799439011';
      mockRestaurantRepository.findOne.mockResolvedValue(null);

      await expect(service.getRestaurant(restaurantId)).rejects.toThrow(
        new NotFoundException(`Restaurant with ID ${restaurantId} not found`),
      );
    });
  });

  describe('getAllRestaurants', () => {
    it('should return all restaurants', async () => {
      const restaurants = [
        mockRestaurant,
        {
          ...mockRestaurant,
          _id: new Types.ObjectId('507f1f77bcf86cd799439012'),
        },
      ];
      mockRestaurantRepository.find.mockResolvedValue(restaurants);

      const result = await service.getAllRestaurants();

      expect(mockRestaurantRepository.find).toHaveBeenCalledWith({});
      expect(result).toEqual(restaurants);
    });
  });
});
