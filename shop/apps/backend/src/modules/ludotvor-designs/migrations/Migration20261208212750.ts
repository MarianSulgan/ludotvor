import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261208212750 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "ludotvor_design_preview" ("id" text not null, "owner" text not null, "mockup" text not null, "artwork" text not null, "artwork_sha256" text not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "ludotvor_design_preview_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_ludotvor_design_preview_deleted_at" ON "ludotvor_design_preview" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`create table if not exists "ludotvor_design_revision" ("id" text not null, "preview_id" text not null, "cart_id" text not null, "variant_id" text not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "ludotvor_design_revision_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_ludotvor_design_revision_deleted_at" ON "ludotvor_design_revision" ("deleted_at") WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "ludotvor_design_preview" cascade;`);

    this.addSql(`drop table if exists "ludotvor_design_revision" cascade;`);
  }

}
