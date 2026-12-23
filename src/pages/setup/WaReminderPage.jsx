import { MessageSquare } from "lucide-react";
import ErpModuleView from "../../components/ErpModuleView";

const INITIAL_ROWS = [
  { id: "WA-01", campaignId: "WA-DUE-DEC26", template: "Semester Fee Due Reminder", recipients: 184, delivered: 181, sentOn: "2026-12-22 10:00", status: "Completed" },
  { id: "WA-02", campaignId: "WA-REC-AUTO", template: "Instant Receipt Confirmation", recipients: 42, delivered: 42, sentOn: "2026-12-23 14:30", status: "Completed" },
  { id: "WA-03", campaignId: "WA-HST-REM", template: "Hostel Mess Renewal Alert", recipients: 65, delivered: 0, sentOn: "Scheduled", status: "Pending" },
];

export default function WaReminderPage() {
  return (
    <ErpModuleView
      title="WA Reminder"
      category="Setup"
      subtitle="Automated WhatsApp fee due alerts, receipt confirmations & parent notifications."
      icon={MessageSquare}
      actionLabel="Send WA Broadcast"
      csvFilename="wa-reminder-campaigns.csv"
      initialRows={INITIAL_ROWS}
      columns={[
        { key: "campaignId", label: "Campaign ID", render: (r) => <span className="font-mono font-semibold text-blue-700">{r.campaignId}</span> },
        { key: "template", label: "WhatsApp Template", render: (r) => <span className="font-semibold text-slate-900">{r.template}</span> },
        { key: "recipients", label: "Recipients", align: "right" },
        { key: "delivered", label: "Delivered", align: "right" },
        { key: "sentOn", label: "Schedule / Sent" },
        { key: "status", label: "Status" },
      ]}
      formFields={[
        { key: "campaignId", label: "Campaign ID", defaultValue: "WA-DUE-JAN27" },
        { key: "template", label: "Template Name", type: "select", defaultValue: "Semester Fee Due Reminder", options: ["Semester Fee Due Reminder", "Instant Receipt Confirmation", "Hostel Mess Renewal Alert", "Cheque Bounce Notice"] },
        { key: "recipients", label: "Target Recipients", type: "number", defaultValue: "95" },
        { key: "delivered", label: "Delivered", type: "number", defaultValue: "95" },
        { key: "sentOn", label: "Schedule", defaultValue: "2026-12-23 16:30" },
      ]}
    />
  );
}
