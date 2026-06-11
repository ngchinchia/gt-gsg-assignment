CREATE TABLE teachers (
  id               SERIAL          PRIMARY KEY,
  name             VARCHAR(100)    NOT NULL,
  email            VARCHAR(255)    NOT NULL UNIQUE,
  contact_number   VARCHAR(20)     NOT NULL,
  
  -- Enforces matching frontend selections
  subject          VARCHAR(100)    NOT NULL,
  CONSTRAINT check_valid_subject CHECK (
    subject IN (
      'English Language',
      'Mother Tongue Language',
      'Mathematics',
      'Science',
      'Art',
      'Music',
      'Physical Education',
      'Social Studies',
      'Character and Citizenship Education'
    )
  ),
  created_at       TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE TABLE classes (
  id           SERIAL       PRIMARY KEY,

  level        VARCHAR(50)  NOT NULL,
  name         VARCHAR(50)  NOT NULL,
  -- A teacher can only manage 1 class
  teacher_id   INTEGER      NOT NULL UNIQUE
                            REFERENCES teachers(id)
                            ON DELETE RESTRICT
                            ON UPDATE CASCADE,

  created_at   TIMESTAMPTZ  NOT NULL DEFAULT NOW(),

  CONSTRAINT check_valid_level CHECK (
    level IN (
      'Primary 1',
      'Primary 2',
      'Primary 3',
      'Primary 4',
      'Primary 5',
      'Primary 6'
    )
  ),
  -- Allows 'Class A' across multiple different levels
  CONSTRAINT unique_class_per_level UNIQUE (level, name)
);