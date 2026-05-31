// shared/constants.ts
export enum UserTopics {
  REGISTER = 'register',
  LOGIN = 'login',
  
}
export enum ConcertTopics {
  CREATE='concert_create',
  CHANGE_STATUS="concert_change_status",
  UPDATE="concert_update",
  LIST="concert_list"
}


export enum ServiceNames {
  USER_SERVICE = 'USER_MICROSERVICE',
  CONCERT_SERVICE='CONCERT_MICROSERVICE'
}
export enum ConcertStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  CANCELED = 'canceled',
  SOLD_OUT = 'sold_out',
}
