---
paths:
  - "src/**/*.entity.ts"
---

# Entities (TypeORM)

- Register each entity with `TypeOrmModule.forFeature([Entity])` in its feature module; `autoLoadEntities` picks it up. `synchronize` is on for this throwaway database, so no migrations.
- Ids: `@PrimaryGeneratedColumn('uuid')`.
- Keep the foreign key as its own column next to the relation (`@Column('uuid') userId` + `@ManyToOne(() => User) user`), so services can set and filter by id without loading the relation.
- Type relation properties as `Relation<User>` / `Relation<Order[]>` (`import { type Relation } from 'typeorm'`). Without it, ESM circular imports between entity files fail at startup.
- Money: integer cents in an `int` (or `bigint` when it can exceed 2^31; `pg` returns `bigint` and `numeric` as strings). Never `float`.
- Time: `timestamptz`. `@CreateDateColumn({ type: 'timestamptz' })`, `@UpdateDateColumn({ type: 'timestamptz' })`.
- Enums: `@Column({ type: 'enum', enum: Status, default: Status.Pending })` with a TS `enum` or a const object.
- Put invariants in the database when it can hold them: `unique: true` or `@Unique([...])`, `@Check('"balance_cents" >= 0')`, `@Index([...])` on columns you filter or sort by, `onDelete` on relations. The service translates violations into 409/422 (see Errors in `AGENTS.md`).
- Optimistic locking when concurrent edits of the same row matter: `@VersionColumn() version: number`.
