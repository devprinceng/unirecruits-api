import { OnEvent } from '@nestjs/event-emitter';
import { Injectable } from '@nestjs/common';

@Injectable()
export class LoggingListener {
  @OnEvent('*.created') // wildcard listens to ANYTHING.created
  handleCreatedEvents(payload: any) {
    console.log('A created event fired:', payload);
  }
}
