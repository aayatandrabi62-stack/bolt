export interface NSSEnrollment {
  id?: string;
  academic_year: string;
  male_students: number;
  female_students: number;
  total_students: number;
  created_at?: string;
  updated_at?: string;
}

export interface Hostel {
  id?: string;
  serial_no: number;
  name: string;
  hostel_type: string;
  capacity: number;
  students_residing: number;
  created_at?: string;
  updated_at?: string;
}

export interface Department {
  id?: string;
  serial_no: number;
  name: string;
  created_at?: string;
  updated_at?: string;
}

export interface Programme {
  id?: string;
  level: string;
  course: string;
  duration: string;
  intake: number;
  sanctioned_intake: number;
  course_type: string;
  general_male: number;
  general_female: number;
  ews_male: number;
  ews_female: number;
  sc_male: number;
  sc_female: number;
  st_male: number;
  st_female: number;
  obc_male: number;
  obc_female: number;
  created_at?: string;
  updated_at?: string;
}

export interface StudentEnrollment {
  id?: string;
  academic_year: string;
  enrollment_mode: string;
  program: string;
  year: string;
  month: string;
  category: string;
  general_male: number;
  general_female: number;
  general_transgender: number;
  ews_male: number;
  ews_female: number;
  ews_transgender: number;
  sc_male: number;
  sc_female: number;
  sc_transgender: number;
  st_male: number;
  st_female: number;
  st_transgender: number;
  obc_male: number;
  obc_female: number;
  obc_transgender: number;
  total: number;
  created_at?: string;
  updated_at?: string;
}

export interface ExaminationResult {
  id?: string;
  academic_year: string;
  mode: string;
  program: string;
  general_male_appeared: number;
  general_male_passed: number;
  general_female_appeared: number;
  general_female_passed: number;
  general_transgender_appeared: number;
  general_transgender_passed: number;
  ews_male_appeared: number;
  ews_male_passed: number;
  ews_female_appeared: number;
  ews_female_passed: number;
  ews_transgender_appeared: number;
  ews_transgender_passed: number;
  sc_male_appeared: number;
  sc_male_passed: number;
  sc_female_appeared: number;
  sc_female_passed: number;
  sc_transgender_appeared: number;
  sc_transgender_passed: number;
  st_male_appeared: number;
  st_male_passed: number;
  st_female_appeared: number;
  st_female_passed: number;
  st_transgender_appeared: number;
  st_transgender_passed: number;
  obc_male_appeared: number;
  obc_male_passed: number;
  obc_female_appeared: number;
  obc_female_passed: number;
  obc_transgender_appeared: number;
  obc_transgender_passed: number;
  total_appeared: number;
  total_passed: number;
  created_at?: string;
  updated_at?: string;
}

export interface Placement {
  id?: string;
  academic_year: string;
  has_placement_cell: boolean;
  male_placed: number;
  female_placed: number;
  total_placed: number;
  median_salary: number;
  created_at?: string;
  updated_at?: string;
}

export interface StaffPosition {
  id?: string;
  staff_type: string;
  group_name: string;
  sanctioned_category: string;
  category: string;
  general_male: number;
  general_female: number;
  general_transgender: number;
  ews_male: number;
  ews_female: number;
  ews_transgender: number;
  sc_male: number;
  sc_female: number;
  sc_transgender: number;
  st_male: number;
  st_female: number;
  st_transgender: number;
  obc_male: number;
  obc_female: number;
  obc_transgender: number;
  total: number;
  created_at?: string;
  updated_at?: string;
}

export interface Scholarship {
  id?: string;
  academic_year: string;
  scheme_type: string;
  category: string;
  general_male: number;
  general_female: number;
  general_transgender: number;
  ews_male: number;
  ews_female: number;
  ews_transgender: number;
  sc_male: number;
  sc_female: number;
  sc_transgender: number;
  st_male: number;
  st_female: number;
  st_transgender: number;
  obc_male: number;
  obc_female: number;
  obc_transgender: number;
  total: number;
  created_at?: string;
  updated_at?: string;
}
