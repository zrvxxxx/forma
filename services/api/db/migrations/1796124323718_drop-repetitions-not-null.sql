-- Up Migration
alter table sets
  alter column repetitions drop not null,
  add constraint sets_weight_or_repetitions_check
    check (weight is not null or repetitions is not null);

-- Down Migration
delete from sets where repetitions is null;

alter table sets
  drop constraint if exists sets_weight_or_repetitions_check,
  alter column repetitions set not null;
