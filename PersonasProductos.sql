CREATE DATABASE PersonasProductos;
USE PersonasProductos;

create table Usuario (
  id varchar(10) not null,
  password varchar(200),
  name varchar(30),
  rol varchar(10),
  Primary key(id)
);

create table Persona (
  cedula varchar(10) not null,
  nombre varchar(30),
  sexo varchar(1),
  Primary key(cedula)
);

create table Producto (
  codigo varchar(10) not null,
  descripcion varchar(30),
  precio integer,
  Primary key(codigo)
);

insert into Usuario (id,password,name,rol) values ('Jbezos','$2a$12$c5/rj6Geze79Ctl1RxHE4O6ZPjvtkVBRadRKrgKTnkOxKw8W1FM1u','Jeff Bezos','PER');
insert into Usuario (id,password,name,rol) values ('Saltman','$2a$12$c5/rj6Geze79Ctl1RxHE4O6ZPjvtkVBRadRKrgKTnkOxKw8W1FM1u','Sam Altman','PRO');
insert into Usuario (id,password,name,rol) values ('Jsanchez','$2a$12$c5/rj6Geze79Ctl1RxHE4O6ZPjvtkVBRadRKrgKTnkOxKw8W1FM1u','Jose Sanchez','ADM');

insert into Persona (cedula,nombre,sexo) values ('111','Juan','M');
insert into Persona (cedula,nombre,sexo) values ('222','Maria','F');
insert into Producto (codigo,descripcion,precio) values ('001','Vino',100);
insert into Producto (codigo,descripcion,precio) values ('002','Chocolate',50);