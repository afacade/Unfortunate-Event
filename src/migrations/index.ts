import * as migration_20261219_180709_initial from './20261219_180709_initial';

export const migrations = [
  {
    up: migration_20261219_180709_initial.up,
    down: migration_20261219_180709_initial.down,
    name: '20261219_180709_initial'
  },
];
