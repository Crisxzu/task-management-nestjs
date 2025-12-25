import { Injectable } from '@nestjs/common';

@Injectable()
export class UtilsService {
  truncate(text: string, length: number = 10) {
    if (text.length > length) {
      return text.substring(0, length) + '...';
    }
    return text;
  }
}
