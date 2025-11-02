/*
  # University Database Management System

  ## Overview
  Complete database schema for university data management including NSS enrollment,
  hostels, departments, programmes, student enrollment, examination results,
  placements, staff information, and scholarships.

  ## New Tables

  ### 1. nss_enrollment
  - Tracks NSS (National Service Scheme) student enrollment
  - Columns: id, academic_year, male_students, female_students, total_students, created_at, updated_at

  ### 2. hostels
  - Manages hostel information
  - Columns: id, serial_no, name, type, capacity, students_residing, created_at, updated_at

  ### 3. departments
  - Stores department/center information
  - Columns: id, serial_no, name, created_at, updated_at

  ### 4. programmes
  - Manages programme offerings
  - Columns: id, level, course, duration, intake, sanctioned_intake, course_type, social_category details, created_at

  ### 5. student_enrollment
  - Detailed student enrollment tracking by category
  - Columns: id, academic_year, program, year, month, category breakdowns (General/EWS/SC/ST/OBC), totals

  ### 6. enrollment_summary
  - Summary of enrollment by mode and category
  - Columns: id, academic_year, mode, category, gender breakdowns, totals

  ### 7. examination_results
  - Tracks examination results by category
  - Columns: id, academic_year, program, category breakdowns with appeared/passed counts

  ### 8. placements
  - Manages student placement data
  - Columns: id, academic_year, male_placed, female_placed, total_placed, median_salary

  ### 9. staff_positions
  - Non-teaching staff information
  - Columns: id, staff_type, group, sanctioned, category, position counts by category

  ### 10. scholarships
  - Scholarship and fellowship data
  - Columns: id, academic_year, scheme_type, category, student counts by gender and category

  ## Security
  - RLS enabled on all tables
  - Policies for authenticated users to manage data
*/

-- NSS Enrollment Table
CREATE TABLE IF NOT EXISTS nss_enrollment (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  academic_year text NOT NULL,
  male_students integer DEFAULT 0,
  female_students integer DEFAULT 0,
  total_students integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE nss_enrollment ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view NSS enrollment"
  ON nss_enrollment FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert NSS enrollment"
  ON nss_enrollment FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update NSS enrollment"
  ON nss_enrollment FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete NSS enrollment"
  ON nss_enrollment FOR DELETE
  TO authenticated
  USING (true);

-- Hostels Table
CREATE TABLE IF NOT EXISTS hostels (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  serial_no integer NOT NULL,
  name text NOT NULL,
  hostel_type text NOT NULL,
  capacity integer DEFAULT 0,
  students_residing integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE hostels ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view hostels"
  ON hostels FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert hostels"
  ON hostels FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update hostels"
  ON hostels FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete hostels"
  ON hostels FOR DELETE
  TO authenticated
  USING (true);

-- Departments Table
CREATE TABLE IF NOT EXISTS departments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  serial_no integer NOT NULL,
  name text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE departments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view departments"
  ON departments FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert departments"
  ON departments FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update departments"
  ON departments FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete departments"
  ON departments FOR DELETE
  TO authenticated
  USING (true);

-- Programmes Table
CREATE TABLE IF NOT EXISTS programmes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  level text NOT NULL,
  course text NOT NULL,
  duration text NOT NULL,
  intake integer DEFAULT 0,
  sanctioned_intake integer DEFAULT 0,
  course_type text NOT NULL,
  general_male integer DEFAULT 0,
  general_female integer DEFAULT 0,
  ews_male integer DEFAULT 0,
  ews_female integer DEFAULT 0,
  sc_male integer DEFAULT 0,
  sc_female integer DEFAULT 0,
  st_male integer DEFAULT 0,
  st_female integer DEFAULT 0,
  obc_male integer DEFAULT 0,
  obc_female integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE programmes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view programmes"
  ON programmes FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert programmes"
  ON programmes FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update programmes"
  ON programmes FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete programmes"
  ON programmes FOR DELETE
  TO authenticated
  USING (true);

-- Student Enrollment Table
CREATE TABLE IF NOT EXISTS student_enrollment (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  academic_year text NOT NULL,
  enrollment_mode text NOT NULL,
  program text NOT NULL,
  year text NOT NULL,
  month text NOT NULL,
  category text NOT NULL,
  general_male integer DEFAULT 0,
  general_female integer DEFAULT 0,
  general_transgender integer DEFAULT 0,
  ews_male integer DEFAULT 0,
  ews_female integer DEFAULT 0,
  ews_transgender integer DEFAULT 0,
  sc_male integer DEFAULT 0,
  sc_female integer DEFAULT 0,
  sc_transgender integer DEFAULT 0,
  st_male integer DEFAULT 0,
  st_female integer DEFAULT 0,
  st_transgender integer DEFAULT 0,
  obc_male integer DEFAULT 0,
  obc_female integer DEFAULT 0,
  obc_transgender integer DEFAULT 0,
  total integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE student_enrollment ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view student enrollment"
  ON student_enrollment FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert student enrollment"
  ON student_enrollment FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update student enrollment"
  ON student_enrollment FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete student enrollment"
  ON student_enrollment FOR DELETE
  TO authenticated
  USING (true);

-- Enrollment Summary Table
CREATE TABLE IF NOT EXISTS enrollment_summary (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  academic_year text NOT NULL,
  mode text NOT NULL,
  category text NOT NULL,
  general_male integer DEFAULT 0,
  general_female integer DEFAULT 0,
  general_transgender integer DEFAULT 0,
  ews_male integer DEFAULT 0,
  ews_female integer DEFAULT 0,
  ews_transgender integer DEFAULT 0,
  sc_male integer DEFAULT 0,
  sc_female integer DEFAULT 0,
  sc_transgender integer DEFAULT 0,
  st_male integer DEFAULT 0,
  st_female integer DEFAULT 0,
  st_transgender integer DEFAULT 0,
  obc_male integer DEFAULT 0,
  obc_female integer DEFAULT 0,
  obc_transgender integer DEFAULT 0,
  total integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE enrollment_summary ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view enrollment summary"
  ON enrollment_summary FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert enrollment summary"
  ON enrollment_summary FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update enrollment summary"
  ON enrollment_summary FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete enrollment summary"
  ON enrollment_summary FOR DELETE
  TO authenticated
  USING (true);

-- Examination Results Table
CREATE TABLE IF NOT EXISTS examination_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  academic_year text NOT NULL,
  mode text NOT NULL,
  program text NOT NULL,
  general_male_appeared integer DEFAULT 0,
  general_male_passed integer DEFAULT 0,
  general_female_appeared integer DEFAULT 0,
  general_female_passed integer DEFAULT 0,
  general_transgender_appeared integer DEFAULT 0,
  general_transgender_passed integer DEFAULT 0,
  ews_male_appeared integer DEFAULT 0,
  ews_male_passed integer DEFAULT 0,
  ews_female_appeared integer DEFAULT 0,
  ews_female_passed integer DEFAULT 0,
  ews_transgender_appeared integer DEFAULT 0,
  ews_transgender_passed integer DEFAULT 0,
  sc_male_appeared integer DEFAULT 0,
  sc_male_passed integer DEFAULT 0,
  sc_female_appeared integer DEFAULT 0,
  sc_female_passed integer DEFAULT 0,
  sc_transgender_appeared integer DEFAULT 0,
  sc_transgender_passed integer DEFAULT 0,
  st_male_appeared integer DEFAULT 0,
  st_male_passed integer DEFAULT 0,
  st_female_appeared integer DEFAULT 0,
  st_female_passed integer DEFAULT 0,
  st_transgender_appeared integer DEFAULT 0,
  st_transgender_passed integer DEFAULT 0,
  obc_male_appeared integer DEFAULT 0,
  obc_male_passed integer DEFAULT 0,
  obc_female_appeared integer DEFAULT 0,
  obc_female_passed integer DEFAULT 0,
  obc_transgender_appeared integer DEFAULT 0,
  obc_transgender_passed integer DEFAULT 0,
  total_appeared integer DEFAULT 0,
  total_passed integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE examination_results ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view examination results"
  ON examination_results FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert examination results"
  ON examination_results FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update examination results"
  ON examination_results FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete examination results"
  ON examination_results FOR DELETE
  TO authenticated
  USING (true);

-- Placements Table
CREATE TABLE IF NOT EXISTS placements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  academic_year text NOT NULL,
  has_placement_cell boolean DEFAULT false,
  male_placed integer DEFAULT 0,
  female_placed integer DEFAULT 0,
  total_placed integer DEFAULT 0,
  median_salary numeric(12, 2) DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE placements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view placements"
  ON placements FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert placements"
  ON placements FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update placements"
  ON placements FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete placements"
  ON placements FOR DELETE
  TO authenticated
  USING (true);

-- Staff Positions Table
CREATE TABLE IF NOT EXISTS staff_positions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  staff_type text NOT NULL,
  group_name text NOT NULL,
  sanctioned_category text NOT NULL,
  category text NOT NULL,
  general_male integer DEFAULT 0,
  general_female integer DEFAULT 0,
  general_transgender integer DEFAULT 0,
  ews_male integer DEFAULT 0,
  ews_female integer DEFAULT 0,
  ews_transgender integer DEFAULT 0,
  sc_male integer DEFAULT 0,
  sc_female integer DEFAULT 0,
  sc_transgender integer DEFAULT 0,
  st_male integer DEFAULT 0,
  st_female integer DEFAULT 0,
  st_transgender integer DEFAULT 0,
  obc_male integer DEFAULT 0,
  obc_female integer DEFAULT 0,
  obc_transgender integer DEFAULT 0,
  total integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE staff_positions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view staff positions"
  ON staff_positions FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert staff positions"
  ON staff_positions FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update staff positions"
  ON staff_positions FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete staff positions"
  ON staff_positions FOR DELETE
  TO authenticated
  USING (true);

-- Scholarships Table
CREATE TABLE IF NOT EXISTS scholarships (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  academic_year text NOT NULL,
  scheme_type text NOT NULL,
  category text NOT NULL,
  general_male integer DEFAULT 0,
  general_female integer DEFAULT 0,
  general_transgender integer DEFAULT 0,
  ews_male integer DEFAULT 0,
  ews_female integer DEFAULT 0,
  ews_transgender integer DEFAULT 0,
  sc_male integer DEFAULT 0,
  sc_female integer DEFAULT 0,
  sc_transgender integer DEFAULT 0,
  st_male integer DEFAULT 0,
  st_female integer DEFAULT 0,
  st_transgender integer DEFAULT 0,
  obc_male integer DEFAULT 0,
  obc_female integer DEFAULT 0,
  obc_transgender integer DEFAULT 0,
  total integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE scholarships ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view scholarships"
  ON scholarships FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert scholarships"
  ON scholarships FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update scholarships"
  ON scholarships FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete scholarships"
  ON scholarships FOR DELETE
  TO authenticated
  USING (true);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_nss_enrollment_academic_year ON nss_enrollment(academic_year);
CREATE INDEX IF NOT EXISTS idx_hostels_serial_no ON hostels(serial_no);
CREATE INDEX IF NOT EXISTS idx_departments_serial_no ON departments(serial_no);
CREATE INDEX IF NOT EXISTS idx_programmes_level ON programmes(level);
CREATE INDEX IF NOT EXISTS idx_student_enrollment_academic_year ON student_enrollment(academic_year);
CREATE INDEX IF NOT EXISTS idx_enrollment_summary_academic_year ON enrollment_summary(academic_year);
CREATE INDEX IF NOT EXISTS idx_examination_results_academic_year ON examination_results(academic_year);
CREATE INDEX IF NOT EXISTS idx_placements_academic_year ON placements(academic_year);
CREATE INDEX IF NOT EXISTS idx_scholarships_academic_year ON scholarships(academic_year);