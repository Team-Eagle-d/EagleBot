import { sql, type Kysely } from 'kysely'

// `any` is required here since migrations should be frozen in time. alternatively, keep a "snapshot" db interface.
export async function up(client:Kysely<any>):Promise<void> {
	await client.schema.createTable("attendance")
		.addColumn("discord_server_id", "bigint", (column) => {
			return column.notNull()
				.references("server.discord_server_id");
		})
		.addColumn("discord_user_id", "bigint", (column) => {
			return column.notNull()
				.references("user.discord_user_id");
		})
		.addColumn("attendance_date", "date", (column) => {
			return column.notNull();
		})
		.addColumn("checked_at", "datetime", (column) => {
			return column.notNull();
		})
		.addPrimaryKeyConstraint("attendance_pk", ["discord_server_id", "discord_user_id"])
		.execute();

	await client.schema.createTable("attendance_summary")
		.addColumn("discord_server_id", "bigint", (column) => {
			return column.notNull()
				.references("server.discord_server_id");
		})
		.addColumn("discord_user_id", "bigint", (column) => {
			return column.notNull()
				.references("user.discord_user_id");
		})
		.addColumn("attendance_streak", "int2", (column) => {
			return column.notNull()
				.defaultTo(0)
				.check(sql`attendance_streak >= 0`);
		})
		.addPrimaryKeyConstraint("attendance_pk", ["discord_server_id", "discord_user_id"])
		.execute();
}

// `any` is required here since migrations should be frozen in time. alternatively, keep a "snapshot" db interface.
export async function down(client:Kysely<any>):Promise<void> {
	await client.schema.dropTable("attendance_summary")
		.execute();

	await client.schema.dropTable("attendance")
		.execute();
}
