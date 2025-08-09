create table blogs (id SERIAL PRIMARY KEY, author text, url text NOT NULL, title text NOT NULL, likes integer DEFAULT 0);
insert into blogs (author, url, title) values ('Iron Man', 'https://ironman', 'Relational databases rule the world');
insert into blogs (author, url, title) values ('Brad Pit', 'https://bradpit', 'MongoDB is webscale');
