'use client';

import { useState } from 'react';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Modal from '@/components/ui/Modal';
import Badge from '@/components/ui/Badge';

interface Lead {
  id: string;
  code: string;
  channel: string;
  rt: string;
  name: string;
  contactStatus: string;
  description: string;
  firstContact: string;
  lastContact: string;
  lastAgent: string;
}

export default function LeadsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [leads, setLeads] = useState<Lead[]>([
    {
      id: '1',
      code: 'LD001',
      channel: 'Website',
      rt: 'Direct',
      name: 'John Doe',
      contactStatus: 'Active',
      description: 'Interested in premium package',
      firstContact: '2025/01/15 10:30',
      lastContact: '2025/11/20 14:22',
      lastAgent: 'Sarah Smith',
    },
    {
      id: '2',
      code: 'LD002',
      channel: 'Email',
      rt: 'Referral',
      name: 'Jane Wilson',
      contactStatus: 'Follow-up',
      description: 'Requested product demo',
      firstContact: '2025/02/10 09:15',
      lastContact: '2025/11/22 11:45',
      lastAgent: 'Mike Johnson',
    },
    {
      id: '3',
      code: 'LD003',
      channel: 'Phone',
      rt: 'Cold Call',
      name: 'Robert Brown',
      contactStatus: 'Closed',
      description: 'Not interested at this time',
      firstContact: '2025/03/05 14:20',
      lastContact: '2025/11/18 16:30',
      lastAgent: 'Emily Davis',
    },
  ]);

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active':
        return <Badge variant="success">{status}</Badge>;
      case 'follow-up':
        return <Badge variant="warning">{status}</Badge>;
      case 'closed':
        return <Badge variant="default">{status}</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const filteredLeads = leads.filter((lead) =>
    Object.values(lead).some((value) =>
      value.toString().toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Leads & Contacts</h1>
          <p className="text-gray-400 mt-1">Manage your leads and customer contacts</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          + Add New Lead
        </Button>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <Input
              placeholder="Search leads..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select
            options={[
              { value: 'all', label: 'All Channels' },
              { value: 'website', label: 'Website' },
              { value: 'email', label: 'Email' },
              { value: 'phone', label: 'Phone' },
            ]}
            defaultValue="all"
          />
          <Select
            options={[
              { value: 'all', label: 'All Status' },
              { value: 'active', label: 'Active' },
              { value: 'follow-up', label: 'Follow-up' },
              { value: 'closed', label: 'Closed' },
            ]}
            defaultValue="all"
          />
        </div>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Code</TableHead>
              <TableHead>Channel</TableHead>
              <TableHead>RT</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Contact Status</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>First Contact</TableHead>
              <TableHead>Last Contact</TableHead>
              <TableHead>Last Agent</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLeads.map((lead) => (
              <TableRow key={lead.id}>
                <TableCell className="font-medium">{lead.code}</TableCell>
                <TableCell>{lead.channel}</TableCell>
                <TableCell>{lead.rt}</TableCell>
                <TableCell>{lead.name}</TableCell>
                <TableCell>{getStatusBadge(lead.contactStatus)}</TableCell>
                <TableCell className="max-w-xs truncate">{lead.description}</TableCell>
                <TableCell className="text-sm text-gray-400">{lead.firstContact}</TableCell>
                <TableCell className="text-sm text-gray-400">{lead.lastContact}</TableCell>
                <TableCell>{lead.lastAgent}</TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end space-x-2">
                    <Button variant="ghost" size="sm">
                      View
                    </Button>
                    <Button variant="secondary" size="sm">
                      Edit
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Lead"
        size="lg"
      >
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Code" placeholder="LD###" />
            <Select
              label="Channel"
              options={[
                { value: '', label: 'Select Channel' },
                { value: 'website', label: 'Website' },
                { value: 'email', label: 'Email' },
                { value: 'phone', label: 'Phone' },
                { value: 'social', label: 'Social Media' },
              ]}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input label="Name" placeholder="Enter full name" />
            <Select
              label="Revenue Type"
              options={[
                { value: '', label: 'Select RT' },
                { value: 'direct', label: 'Direct' },
                { value: 'referral', label: 'Referral' },
                { value: 'cold-call', label: 'Cold Call' },
              ]}
            />
          </div>

          <Input label="Description" placeholder="Add notes or description" />

          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Contact Status"
              options={[
                { value: '', label: 'Select Status' },
                { value: 'active', label: 'Active' },
                { value: 'follow-up', label: 'Follow-up' },
                { value: 'closed', label: 'Closed' },
              ]}
            />
            <Input label="Agent" placeholder="Assigned agent" />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Save Lead
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
