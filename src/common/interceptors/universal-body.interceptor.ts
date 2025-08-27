import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { Request } from 'express';
import multer from 'multer';
import { diskStorage } from 'multer';
import * as fs from 'fs';
import * as path from 'path';
@Injectable()
export class UniversalBodyInterceptor implements NestInterceptor {
  private upload: any;

  constructor(private folder?: string) {
    if (folder) {
      // folder provided → handle files
      const uploadPath = path.join(process.cwd(), 'uploads', folder);
      if (!fs.existsSync(uploadPath))
        fs.mkdirSync(uploadPath, { recursive: true });

      this.upload = multer({
        storage: diskStorage({
          destination: uploadPath,
          filename: (req, file, cb) =>
            cb(null, `${Date.now()}-${file.originalname}`),
        }),
      }).any();
    } else {
      // no folder → parse form-data text fields only
      this.upload = multer().none();
    }
  }

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const ctx = context.switchToHttp();
    const req = ctx.getRequest<Request>();

    return new Observable((observer) => {
      this.upload(req, req.res, (err) => {
        if (err) {
          observer.error(err);
          return;
        }

        // parse JSON fields from form-data
        this.parseFormData(req);

        next.handle().subscribe({
          next: (val) => observer.next(val),
          error: (err) => observer.error(err),
          complete: () => observer.complete(),
        });
      });
    });
  }

  private parseFormData(req: Request) {
    if (!req.body) return;

    Object.keys(req.body).forEach((key) => {
      const value = req.body[key];
      if (typeof value === 'string') {
        try {
          req.body[key] = JSON.parse(value);
        } catch {
          req.body[key] = value;
        }
      }
    });
  }
}
