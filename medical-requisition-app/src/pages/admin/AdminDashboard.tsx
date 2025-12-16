import { useNavigate } from 'react-router-dom';
import { Stethoscope, User, FileText, Database, Activity } from 'lucide-react';
// import type { Requisition } from '../../types'; // Removed unused type

export default function AdminDashboard() {
    const navigate = useNavigate();

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-800">Admin Overview</h1>
                <p className="text-slate-500">System statistics and management.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Stat Cards */}
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-slate-500">Total Users</p>
                        <h3 className="text-2xl font-bold text-slate-900 mt-1">3</h3>
                    </div>
                    <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                        <User className="w-6 h-6" />
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-slate-500">Equipment Types</p>
                        <h3 className="text-2xl font-bold text-slate-900 mt-1">6</h3>
                    </div>
                    <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
                        <Database className="w-6 h-6" />
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-slate-500">Total Requests</p>
                        <h3 className="text-2xl font-bold text-slate-900 mt-1">3</h3>
                    </div>
                    <div className="p-3 bg-amber-50 text-amber-600 rounded-lg">
                        <FileText className="w-6 h-6" />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                    <h3 className="font-semibold text-slate-800 mb-4 flex items-center">
                        <Activity className="w-5 h-5 mr-2 text-primary-500" />
                        Quick Actions
                    </h3>
                    <div className="space-y-3">
                        <button
                            onClick={() => navigate('/admin/equipment')}
                            className="w-full flex items-center justify-between p-4 rounded-lg border border-slate-100 bg-slate-50 hover:bg-slate-100 transition-colors text-left"
                        >
                            <span className="font-medium text-slate-700">Manage Equipment</span>
                            <Stethoscope className="w-5 h-5 text-slate-400" />
                        </button>
                        <button
                            onClick={() => navigate('/admin/users')}
                            className="w-full flex items-center justify-between p-4 rounded-lg border border-slate-100 bg-slate-50 hover:bg-slate-100 transition-colors text-left"
                        >
                            <span className="font-medium text-slate-700">Manage Users</span>
                            <User className="w-5 h-5 text-slate-400" />
                        </button>
                    </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                    <h3 className="font-semibold text-slate-800 mb-4">System Status</h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-slate-500">System Healthy</span>
                            <span className="text-emerald-600 font-medium">100%</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-slate-500">Database Connection</span>
                            <span className="text-emerald-600 font-medium">Active</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-slate-500">Last Backup</span>
                            <span className="text-slate-700 font-medium">2 hours ago</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
