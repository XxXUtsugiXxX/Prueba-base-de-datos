create table if not exists brayhan_barrera_bd.clientes (
    id uuid primary key default gen_random_uuid(),
    nombre varchar(150) not null,
    email varchar(150) unique not null,
    telefono varchar(50)
);


-- tabla direcciones

create table if not exists brayhan_barrera_bd.direcciones (
    id uuid primary key default gen_random_uuid(),
    cliente_id uuid not null,
    direccion_texto varchar(255) not null,

    constraint fk_direcciones_cliente foreign key (cliente_id)
        references brayhan_barrera_bd.clientes(id)
        on delete cascade
);


-- tabla proveedores

create table if not exists brayhan_barrera_bd.proveedores (
    id uuid primary key default gen_random_uuid(),
    nombre varchar(150) not null,
    email varchar(150) unique not null
);


-- tabla categorias

create table if not exists brayhan_barrera_bd.categorias (
    id uuid primary key default gen_random_uuid(),
    nombre varchar(120) unique not null
);


-- tabla productos

create table if not exists brayhan_barrera_bd.productos (
    id uuid primary key default gen_random_uuid(),
    sku varchar(100) unique not null,
    nombre varchar(200) not null,
    categoria_id uuid not null,
    proveedor_id uuid not null,

    constraint fk_productos_categoria foreign key (categoria_id)
        references brayhan_barrera_bd.categorias(id),
    constraint fk_productos_proveedor foreign key (proveedor_id)
        references brayhan_barrera_bd.proveedores(id)
);


ALTER TABLE brayhan_barrera_bd.productos 
ADD CONSTRAINT fk_productos_categoria FOREIGN KEY (categoria_id)
REFERENCES brayhan_barrera_bd.categorias (id) ON DELETE CASCADE;

ALTER TABLE brayhan_barrera_bd.productos 
ADD CONSTRAINT fk_productos_proveedor FOREIGN KEY (proveedor_id)
REFERENCES brayhan_barrera_bd.proveedores(id) ON DELETE CASCADE;


-- tabla transacciones

create table if not exists brayhan_barrera_bd.transacciones (
    id uuid primary key default gen_random_uuid(),
    codigo_transaccion varchar(100) unique  not null,
    fecha date not null,
    cliente_id uuid not null,

    constraint fk_transacciones_cliente foreign key (cliente_id)
        references brayhan_barrera_bd.clientes(id)
);

--tabla detalle_transaccion

create table if not exists brayhan_barrera_bd.detalle_transaccion (
    id uuid primary key default gen_random_uuid(),
    transaccion_id uuid not null,
    producto_id uuid not null,
    precio_unitario numeric check (precio_unitario > 0) not null,
    cantidad integer check (cantidad >= 0) not null,
    total_linea numeric check (total_linea  >= 0)  not null,


    constraint fk_detalle_transaccion_transaccion foreign key (transaccion_id)
        references brayhan_barrera_bd.transacciones(id)
        on delete cascade,

    constraint fk_detalle_transaccion_producto foreign key (producto_id)
        references brayhan_barrera_bd.productos(id)
        on delete cascade

);



insert into brayhan_barrera_bd.clientes (nombre, email, telefono)
select distinct 
	customer_name,
	customer_email,
	customer_phone
from brayhan_barrera_bd.pm_prueba_desempeno_data_m4
where customer_email is not null
on conflict (email) do nothing;

insert into brayhan_barrera_bd.direcciones (cliente_id, direccion_texto)
select distinct 
	c.id ,
	p.customer_address
from brayhan_barrera_bd.pm_prueba_desempeno_data_m4 p
join brayhan_barrera_bd.clientes c
on c.email = p.customer_email 
where p.customer_address is not null;

insert into brayhan_barrera_bd.proveedores (nombre, email)
select distinct 
	supplier_name,
	supplier_email
from brayhan_barrera_bd.pm_prueba_desempeno_data_m4
where supplier_email  is not null 
on conflict (email) do nothing;


insert into brayhan_barrera_bd.categorias  (nombre)
select distinct 
	product_category 
from brayhan_barrera_bd.pm_prueba_desempeno_data_m4
where product_category is not null 
on conflict (nombre) do nothing;


insert into brayhan_barrera_bd.productos   (sku, nombre, categoria_id, proveedor_id)
select distinct 
	p.product_sku,
	p.product_name,
	c.id,
	p2.id
from brayhan_barrera_bd.pm_prueba_desempeno_data_m4 p
join brayhan_barrera_bd.categorias c 
on c.nombre = p.product_category 
join brayhan_barrera_bd.proveedores p2 
on p2.email = p.supplier_email 
where p.product_sku  is not null 
on conflict (sku) do nothing;



insert into brayhan_barrera_bd.transacciones (codigo_transaccion, fecha, cliente_id)
select distinct 
	p.transaction_id,
	p.date,
	c.id
from brayhan_barrera_bd.pm_prueba_desempeno_data_m4 p
join brayhan_barrera_bd.clientes c 
on c.email = p.customer_email;





insert into brayhan_barrera_bd.detalle_transaccion  (transaccion_id, producto_id, precio_unitario, cantidad, total_linea)
select 
	t.id,
	pr.id,
	p.unit_price,
	p.quantity,
	p.total_line_value
from brayhan_barrera_bd.pm_prueba_desempeno_data_m4 p
join brayhan_barrera_bd.clientes c 
	on c.email = p.customer_email
join brayhan_barrera_bd.transacciones t 
	on t.cliente_id = c.id
	and t.fecha = p.date
join brayhan_barrera_bd.productos pr
	on pr.sku = p.product_sku;
