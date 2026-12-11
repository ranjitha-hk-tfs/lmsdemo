CREATE TABLE IF NOT EXISTS registration (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name VARCHAR(255) NOT NULL CHECK (length(trim(name)) > 0),
  email VARCHAR(255) NOT NULL CHECK (length(trim(email)) > 0),
  course VARCHAR(255) NOT NULL CHECK (length(trim(course)) > 0),
  location VARCHAR(255) NOT NULL CHECK (length(trim(location)) > 0)
);
