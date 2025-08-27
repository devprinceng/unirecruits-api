// import {
//   Injectable,
//   NestInterceptor,
//   ExecutionContext,
//   CallHandler,
// } from '@nestjs/common';
// import { Observable } from 'rxjs';
// import multer from 'multer';
// import * as path from 'path';
// import * as fs from 'fs';

// // Dynamic storage engine
// function getMulterStorage(folder: string) {
//   const uploadPath = path.join(__dirname, '../../../uploads', folder);

//   // Ensure folder exists
//   if (!fs.existsSync(uploadPath)) {
//     fs.mkdirSync(uploadPath, { recursive: true });
//   }

//   return multer.diskStorage({
//     destination: uploadPath,
//     filename: (req, file, cb) => {
//       cb(null, `${Date.now()}-${file.originalname}`);
//     },
//   });
// }

// @Injectable()
// export class UniversalBodyInterceptor implements NestInterceptor {
//   constructor(private readonly folder: string = 'general') {}

//   intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
//     const ctx = context.switchToHttp();
//     const req = ctx.getRequest();

//     const upload = multer({ storage: getMulterStorage(this.folder) }).any();

//     return new Observable((observer) => {
//       upload(req, req.res, (err) => {
//         if (err) {
//           observer.error(err);
//           return;
//         }

//         // Parse form-data text fields into proper JSON where possible
//         if (req.body && typeof req.body === 'object') {
//           Object.keys(req.body).forEach((key) => {
//             try {
//               req.body[key] = JSON.parse(req.body[key]);
//             } catch {
//               // leave as string
//             }
//           });
//         }

//         observer.next(next.handle());
//         observer.complete();
//       });
//     });
//   }
// }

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
  private upload?: any;

  /**
   * @param folder optional folder for file uploads
   */
  constructor(private folder?: string) {
    if (folder) {
      // ensure folder exists
      const uploadPath = path.join(process.cwd(), 'uploads', folder);
      if (!fs.existsSync(uploadPath)) {
        fs.mkdirSync(uploadPath, { recursive: true });
      }

      this.upload = multer({
        storage: diskStorage({
          destination: uploadPath,
          filename: (req, file, cb) => {
            const uniqueName = `${Date.now()}-${file.originalname}`;
            cb(null, uniqueName);
          },
        }),
      }).any();
    }
  }

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const ctx = context.switchToHttp();
    const req = ctx.getRequest<Request>();

    if (!this.upload) {
      // No file upload needed, just parse form-data
      this.parseFormData(req);
      return next.handle();
    }

    // File upload + parse form-data
    return new Promise((resolve, reject) => {
      this.upload(req, req.res, (err) => {
        if (err) return reject(err);

        this.parseFormData(req);
        resolve(next.handle());
      });
    }) as any;
  }

  private parseFormData(req: Request) {
    if (!req.body) return;

    Object.keys(req.body).forEach((key) => {
      const value = req.body[key];
      if (typeof value === 'string') {
        try {
          req.body[key] = JSON.parse(value); // parse arrays/objects
        } catch {
          // leave as string
          req.body[key] = value;
        }
      }
    });
  }
}
