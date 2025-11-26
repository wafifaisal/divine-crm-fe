'use client';

import { useState } from 'react';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Modal from '@/components/ui/Modal';
import Badge from '@/components/ui/Badge';

interface Problem {
  id: string;
  problem: string;
  rt: string;
  serviceType: string;
  paymentConfirmation: string;
  clientId: string;
  clientSerial: string;
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'critical';
}

export default function ProblemsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [problems, setProblems] = useState<Problem[]>([
    {
      id: '1',
      problem: 'Login authentication failure',
      rt: 'Technical',
      serviceType: 'Web Application',
      paymentConfirmation: 'Confirmed',
      clientId: 'CLI-2341',
      clientSerial: 'SN-98765',
      status: 'open',
      priority: 'high',
    },
    {
      id: '2',
      problem: 'Payment processing error',
      rt: 'Billing',
      serviceType: 'Payment Gateway',
      paymentConfirmation: 'Pending',
      clientId: 'CLI-2342',
      clientSerial: 'SN-98766',
      status: 'in-progress',
      priority: 'critical',
    },
    {
      id: '3',
      problem: 'Data synchronization issue',
      rt: 'Technical',
      serviceType: 'Database',
      paymentConfirmation: 'Confirmed',
      clientId: 'CLI-2343',
      clientSerial: 'SN-98767',
      status: 'resolved',
      priority: 'medium',
    },
  ]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'open':
        return <Badge variant="danger">Open</Badge>;
      case 'in-progress':
        return <Badge variant="warning">In Progress</Badge>;
      case 'resolved':
        return <Badge variant="success">Resolved</Badge>;
      case 'closed':
        return <Badge variant="default">Closed</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'critical':
        return <Badge variant="danger">Critical</Badge>;
      case 'high':
        return <Badge variant="warning">High</Badge>;
      case 'medium':
        return <Badge variant="info">Medium</Badge>;
      case 'low':
        return <Badge variant="default">Low</Badge>;
      default:
        return <Badge>{priority}</Badge>;
    }
  };

  const filteredProblems = problems.filter((problem) =>
    Object.values(problem).some((value) =>
      value.toString().toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Problems</h1>
          <p className="text-gray-400 mt-1">Issue tracking and resolution management</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          + Report Problem
        </Button>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <Input
              placeholder="Search problems..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select
            options={[
              { value: 'all', label: 'All Status' },
              { value: 'open', label: 'Open' },
              { value: 'in-progress', label: 'In Progress' },
              { value: 'resolved', label: 'Resolved' },
              { value: 'closed', label: 'Closed' },
            ]}
            defaultValue="all"
          />
          <Select
            options={[
              { value: 'all', label: 'All Priority' },
              { value: 'critical', label: 'Critical' },
              { value: 'high', label: 'High' },
              { value: 'medium', label: 'Medium' },
              { value: 'low', label: 'Low' },
            ]}
            defaultValue="all"
          />
        </div>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Problem</TableHead>
              <TableHead>RT</TableHead>
              <TableHead>Service Type</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead>Client ID</TableHead>
              <TableHead>Client Serial</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredProblems.map((problem) => (
              <TableRow key={problem.id}>
                <TableCell className="font-medium max-w-xs">{problem.problem}</TableCell>
                <TableCell>{problem.rt}</TableCell>
                <TableCell>{problem.serviceType}</TableCell>
                <TableCell>
                  <Badge variant={problem.paymentConfirmation === 'Confirmed' ? 'success' : 'warning'}>
                    {problem.paymentConfirmation}
                  </Badge>
                </TableCell>
                <TableCell className="font-mono text-sm">{problem.clientId}</TableCell>
                <TableCell className="font-mono text-sm">{problem.clientSerial}</TableCell>
                <TableCell>{getPriorityBadge(problem.priority)}</TableCell>
                <TableCell>{getStatusBadge(problem.status)}</TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end space-x-2">
                    <Button variant="ghost" size="sm">
                      View
                    </Button>
                    <Button variant="secondary" size="sm">
                      Update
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
        title="Report New Problem"
        size="lg"
      >
        <form className="space-y-4">
          <Input label="Problem Description" placeholder="Describe the issue" />

          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Revenue Type"
              options={[
                { value: '', label: 'Select RT' },
                { value: 'technical', label: 'Technical' },
                { value: 'billing', label: 'Billing' },
                { value: 'support', label: 'Support' },
              ]}
            />
            <Input label="Service Type" placeholder="e.g., Web Application" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input label="Client ID" placeholder="CLI-####" />
            <Input label="Client Serial" placeholder="SN-#####" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Priority"
              options={[
                { value: '', label: 'Select Priority' },
                { value: 'low', label: 'Low' },
                { value: 'medium', label: 'Medium' },
                { value: 'high', label: 'High' },
                { value: 'critical', label: 'Critical' },
              ]}
            />
            <Select
              label="Payment Status"
              options={[
                { value: '', label: 'Select Status' },
                { value: 'confirmed', label: 'Confirmed' },
                { value: 'pending', label: 'Pending' },
                { value: 'failed', label: 'Failed' },
              ]}
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Submit Problem
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
