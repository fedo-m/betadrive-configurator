import { mspHelper } from "@/js/msp/MSPHelper";

export interface ServoResource {
    pin: string | null;
    label?: string;
}

/** Read logical SERVO resources and physical labels from Betadrive firmware. */
export async function loadServoResources(): Promise<Map<number, ServoResource>> {
    const resources = new Map<number, ServoResource>();

    try {
        const entries = await mspHelper.getServoResources();
        for (const entry of entries) {
            resources.set(entry.index, { pin: entry.pin, label: entry.label || undefined });
        }
    } catch (error) {
        // Resource annotations are optional; the Servo tab remains usable when
        // a legacy firmware build does not support the CLI session.
        console.warn("Failed to load servo resource assignments", error);
    }

    return resources;
}
