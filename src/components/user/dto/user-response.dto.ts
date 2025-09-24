import { User } from '../entities/user.entity';

export class UserResponseDto {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  department?: string;
  designation?: string;
  role: 'admin' | 'staff' | 'user';
  dateOfEmployment?: Date;
  promotionStatus?: string;
  currentLevel?: string;
  resumeUrl?: string;

  static toResponse(user: User): UserResponseDto {
    return {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
      role: user.role,
      department: user.department,
      designation: user.designation,
      promotionStatus: user.promotionStatus,
      currentLevel: user.currentLevel,
      resumeUrl: user.resumeUrl,
      dateOfEmployment: user.dateOfEmployment,
    };
  }
}
