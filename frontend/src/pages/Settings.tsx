export default function Settings() {
  return (
    <div className="space-y-4 max-w-xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Settings</h1>
        <p className="text-sm text-slate-500">
          Update your basic account preferences.
        </p>
      </div>

      {/* Content box */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <div>
          <p className="text-slate-700 font-medium">Profile</p>
          <p className="text-sm text-slate-500">
            Manage your personal information and email.
          </p>
        </div>

        <div className="pt-2 border-t border-slate-100">
          <p className="text-slate-700 font-medium">Notifications</p>
          <p className="text-sm text-slate-500">
            Control how you receive system alerts.
          </p>
        </div>
      </div>
    </div>
  );
}
