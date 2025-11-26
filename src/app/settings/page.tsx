'use client';

import { useState } from 'react';
import { Card, CardHeader, CardBody } from '@/components/ui/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Badge from '@/components/ui/Badge';

interface Transaction {
  id: string;
  parameter: string;
  startDate: string;
  endDate: string;
  status: string;
}

export default function SettingsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: '1',
      parameter: 'regular_account',
      startDate: '2023/01/01 00:00',
      endDate: '2024/12/31 23:59',
      status: 'email_confirmed',
    },
    {
      id: '2',
      parameter: 'phone_account',
      startDate: '2023/06/15 10:30',
      endDate: '2024/12/31 23:59',
      status: 'email_confirmed',
    },
    {
      id: '3',
      parameter: 'premium_access',
      startDate: '2023/11/01 00:00',
      endDate: '2024/11/01 00:00',
      status: 'email_confirmed',
    },
  ]);

  const [activeTab, setActiveTab] = useState<'general' | 'transactions' | 'security' | 'notifications'>('general');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-gray-400 mt-1">Manage your system configuration and preferences</p>
      </div>

      <div className="border-b border-gray-800">
        <nav className="flex space-x-8">
          {['general', 'transactions', 'security', 'notifications'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`py-4 px-1 border-b-2 font-medium text-sm capitalize transition-colors ${
                activeTab === tab
                  ? 'border-primary-500 text-primary-500'
                  : 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      {activeTab === 'general' && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <h2 className="text-lg font-semibold text-white">General Settings</h2>
            </CardHeader>
            <CardBody>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Company Name" defaultValue="Divine CRM" />
                  <Input label="Email" type="email" defaultValue="admin@divinecrm.com" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Phone" type="tel" defaultValue="+1 234 567 8900" />
                  <Input label="Website" defaultValue="https://divinecrm.com" />
                </div>
                <Input label="Address" defaultValue="123 Business Street, City, State 12345" />
                <div className="flex justify-end pt-4">
                  <Button>Save Changes</Button>
                </div>
              </form>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-lg font-semibold text-white">API Configuration</h2>
            </CardHeader>
            <CardBody>
              <form className="space-y-4">
                <Input label="API Key" type="password" defaultValue="sk-xxxxxxxxxxxxxxxx" />
                <Input label="API Endpoint" defaultValue="https://api.divinecrm.com/v1" />
                <div className="flex justify-end pt-4">
                  <Button>Update API Settings</Button>
                </div>
              </form>
            </CardBody>
          </Card>
        </div>
      )}

      {activeTab === 'transactions' && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">Transactions</h2>
              <Button size="sm">Export</Button>
            </div>
          </CardHeader>
          <CardBody>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Parameter</TableHead>
                  <TableHead>Start Date</TableHead>
                  <TableHead>End Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell className="font-medium">{transaction.parameter}</TableCell>
                    <TableCell className="text-sm text-gray-400">{transaction.startDate}</TableCell>
                    <TableCell className="text-sm text-gray-400">{transaction.endDate}</TableCell>
                    <TableCell>
                      <Badge variant="success">{transaction.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        View Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardBody>
        </Card>
      )}

      {activeTab === 'security' && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <h2 className="text-lg font-semibold text-white">Security Settings</h2>
            </CardHeader>
            <CardBody>
              <form className="space-y-4">
                <Input label="Current Password" type="password" placeholder="Enter current password" />
                <Input label="New Password" type="password" placeholder="Enter new password" />
                <Input label="Confirm Password" type="password" placeholder="Confirm new password" />
                <div className="flex justify-end pt-4">
                  <Button>Update Password</Button>
                </div>
              </form>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-lg font-semibold text-white">Two-Factor Authentication</h2>
            </CardHeader>
            <CardBody>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Enable 2FA</p>
                  <p className="text-sm text-gray-400 mt-1">Add an extra layer of security to your account</p>
                </div>
                <Button variant="secondary">Configure</Button>
              </div>
            </CardBody>
          </Card>
        </div>
      )}

      {activeTab === 'notifications' && (
        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold text-white">Notification Preferences</h2>
          </CardHeader>
          <CardBody>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-800">
                <div>
                  <p className="text-white font-medium">Email Notifications</p>
                  <p className="text-sm text-gray-400">Receive email updates about your account</p>
                </div>
                <input type="checkbox" className="w-5 h-5" defaultChecked />
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-800">
                <div>
                  <p className="text-white font-medium">Lead Updates</p>
                  <p className="text-sm text-gray-400">Get notified when leads are updated</p>
                </div>
                <input type="checkbox" className="w-5 h-5" defaultChecked />
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-800">
                <div>
                  <p className="text-white font-medium">Problem Alerts</p>
                  <p className="text-sm text-gray-400">Receive alerts for new problems</p>
                </div>
                <input type="checkbox" className="w-5 h-5" defaultChecked />
              </div>
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="text-white font-medium">AI Agent Updates</p>
                  <p className="text-sm text-gray-400">Get updates about AI agent activities</p>
                </div>
                <input type="checkbox" className="w-5 h-5" />
              </div>
              <div className="flex justify-end pt-4">
                <Button>Save Preferences</Button>
              </div>
            </div>
          </CardBody>
        </Card>
      )}
    </div>
  );
}
