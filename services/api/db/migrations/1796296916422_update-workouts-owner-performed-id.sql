-- Up Migration
drop index if exists workouts_owner_performed_id_idx;

create index workouts_owner_performed_id_idx
  on workouts (owner_id, performed_on, created_at, id);

-- Down Migration
drop index if exists workouts_owner_performed_id_idx;

create index workouts_owner_performed_id_idx
  on workouts (owner_id, performed_on, id);
