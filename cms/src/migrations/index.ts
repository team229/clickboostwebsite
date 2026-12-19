import * as migration_20261219_080316_initial from './20261219_080316_initial';

export const migrations = [
  {
    up: migration_20261219_080316_initial.up,
    down: migration_20261219_080316_initial.down,
    name: '20261219_080316_initial'
  },
];
