import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';

import { AppModule } from './../src/app.module';

interface RestaurantData {
  _id: string;
  name: string;
  openHour: string;
  closeHour: string;
}

interface ReservationData {
  _id: string;
  restaurantId: string;
  guestName: string;
  date: string;
}

interface CreateRestaurantResponse {
  data: {
    createRestaurant: RestaurantData;
  };
}

interface GetRestaurantsResponse {
  data: {
    getRestaurants: RestaurantData[];
  };
}

interface CreateReservationResponse {
  data: {
    createReservation: ReservationData;
  };
}

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(() => {
    process.env.NODE_ENV = 'test';
  });

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
    if (global.__MONGOD__) {
      await global.__MONGOD__.stop();
      global.__MONGOD__ = undefined;
    }
  });

  afterAll(() => {
    delete process.env.NODE_ENV;
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  describe('Restaurant', () => {
    it('should create a restaurant', async () => {
      const createRestaurantMutation = `
        mutation {
          createRestaurant(input: {
            name: "Test Restaurant"
            openHour: "09:00"
            closeHour: "22:00"
          }) {
            _id
            name
            openHour
            closeHour
          }
        }
      `;

      const response = await request(app.getHttpServer())
        .post('/graphql')
        .send({ query: createRestaurantMutation })
        .expect(200);

      const responseBody = response.body as CreateRestaurantResponse;
      expect(responseBody.data.createRestaurant).toMatchObject({
        _id: expect.any(String) as string,
        name: 'Test Restaurant',
        openHour: '09:00',
        closeHour: '22:00',
      });
    });

    it('should get all restaurants', async () => {
      // First create a restaurant
      const createRestaurantMutation = `
        mutation {
          createRestaurant(input: {
            name: "Test Restaurant"
            openHour: "09:00"
            closeHour: "22:00"
          }) {
            _id
          }
        }
      `;

      await request(app.getHttpServer())
        .post('/graphql')
        .send({ query: createRestaurantMutation });

      // Then get all restaurants
      const getRestaurantsQuery = `
        query {
          getRestaurants {
            _id
            name
            openHour
            closeHour
          }
        }
      `;

      const response = await request(app.getHttpServer())
        .post('/graphql')
        .send({ query: getRestaurantsQuery })
        .expect(200);

      const responseBody = response.body as GetRestaurantsResponse;
      expect(responseBody.data.getRestaurants).toHaveLength(1);
      expect(responseBody.data.getRestaurants[0]).toMatchObject({
        _id: expect.any(String) as string,
        name: 'Test Restaurant',
        openHour: '09:00',
        closeHour: '22:00',
      });
    });
  });

  describe('Reservation', () => {
    it('should create a reservation', async () => {
      const createRestaurantMutation = `
        mutation {
          createRestaurant(input: {
            name: "Test Restaurant"
            openHour: "09:00"
            closeHour: "22:00"
          }) {
            _id
          }
        }
      `;

      const restaurantResponse = await request(app.getHttpServer())
        .post('/graphql')
        .send({ query: createRestaurantMutation });

      const restaurantBody =
        restaurantResponse.body as CreateRestaurantResponse;
      const restaurantId = restaurantBody.data.createRestaurant._id;

      const createReservationMutation = `
        mutation {
          createReservation(input: {
            restaurantId: "${restaurantId}"
            guestName: "John Doe"
            date: "2024-12-03T12:00:00Z"
          }) {
            _id
            restaurantId
            guestName
            date
          }
        }
      `;

      const response = await request(app.getHttpServer())
        .post('/graphql')
        .send({ query: createReservationMutation })
        .expect(200);

      const responseBody = response.body as CreateReservationResponse;
      expect(responseBody.data.createReservation).toMatchObject({
        _id: expect.any(String) as string,
        restaurantId: restaurantId,
        guestName: 'John Doe',
        date: expect.any(String) as string,
      });
    });
  });
});
