import type { Database } from "@eaglebot/database";
import type { Generated } from "kysely";

export interface EagleBotDatabase extends Database {
    readonly attendance:AttendanceTable;
    readonly attendanceSummary:AttendanceSummaryTable;
}

// 모든 요청을 수정 없이 저장합니다.
export interface AttendanceTable {
    readonly discordServerId:bigint;
    readonly discordUserId:bigint;

    /**
     * JS에서는 Date로 해석됩니다.
     * (YYYY-MM-DDT00:00:00.000Z)
     */
    readonly attendanceDate:string;
    readonly checkedAt:Date;
}

export interface AttendanceSummaryTable {
    readonly discordServerId:bigint;
    readonly discordUserId:bigint;
    readonly attendanceStreak:Generated<number>;
}
