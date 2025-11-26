'use client';

import { useState, useMemo } from 'react';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Modal from '@/components/ui/Modal';
import Badge from '@/components/ui/Badge';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Pagination } from '@/components/ui/Pagination';
import { EmptyState } from '@/components/ui/EmptyState';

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

type SortField = keyof Lead | null;
type SortDirection = 'asc' | 'desc' | null;

export default function LeadsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [sortField, setSortField] = useState<SortField>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>(null);

  const [leads] = useState<Lead[]>([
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

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : sortDirection === 'desc' ? null : 'asc');
      if (sortDirection === 'desc') {
        setSortField(null);
      }
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const filteredAndSortedLeads = useMemo(() => {
    let result = leads.filter((lead) =>
      Object.values(lead).some((value) =>
        value.toString().toLowerCase().includes(searchQuery.toLowerCase())
      )
    );

    if (sortField && sortDirection) {
      result = [...result].sort((a, b) => {
        const aVal = a[sortField];
        const bVal = b[sortField];
        if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [leads, searchQuery, sortField, sortDirection]);

  const totalPages = Math.ceil(filteredAndSortedLeads.length / itemsPerPage);
  const paginatedLeads = filteredAndSortedLeads.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: 'Dashboard', href: '/' },
          { label: 'Leads & Contacts' },
        ]}
      />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Leads & Contacts</h1>
          <p className="text-gray-400 mt-2">Manage your leads and customer contacts</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Add New Lead
        </Button>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="flex-1 w-full">
            <div className="relative">
              <svg
                className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <Input
                placeholder="Search leads by name, code, channel..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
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
            <Button variant="secondary">
              <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Export
            </Button>
          </div>
        </div>
      </div>

      {paginatedLeads.length === 0 ? (
        <EmptyState
          icon="👥"
          title="No leads found"
          description={searchQuery ? `No results found for "${searchQuery}"` : "Get started by adding your first lead"}
          action={{
            label: 'Add New Lead',
            onClick: () => setIsModalOpen(true),
          }}
        />
      ) : (
        <>
          <div className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead sortable sorted={sortField === 'code' ? sortDirection : null} onSort={() => handleSort('code')}>
                    Code
                  </TableHead>
                  <TableHead sortable sorted={sortField === 'channel' ? sortDirection : null} onSort={() => handleSort('channel')}>
                    Channel
                  </TableHead>
                  <TableHead sortable sorted={sortField === 'rt' ? sortDirection : null} onSort={() => handleSort('rt')}>
                    RT
                  </TableHead>
                  <TableHead sortable sorted={sortField === 'name' ? sortDirection : null} onSort={() => handleSort('name')}>
                    Name
                  </TableHead>
                  <TableHead sortable sorted={sortField === 'contactStatus' ? sortDirection : null} onSort={() => handleSort('contactStatus')}>
                    Status
                  </TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead sortable sorted={sortField === 'firstContact' ? sortDirection : null} onSort={() => handleSort('firstContact')}>
                    First Contact
                  </TableHead>
                  <TableHead sortable sorted={sortField === 'lastContact' ? sortDirection : null} onSort={() => handleSort('lastContact')}>
                    Last Contact
                  </TableHead>
                  <TableHead sortable sorted={sortField === 'lastAgent' ? sortDirection : null} onSort={() => handleSort('lastAgent')}>
                    Last Agent
                  </TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedLeads.map((lead) => (
                  <TableRow key={lead.id}>
                    <TableCell className="font-medium text-primary-400">{lead.code}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="text-xl">
                          {lead.channel === 'Website' ? '🌐' : lead.channel === 'Email' ? '📧' : '📞'}
                        </span>
                        {lead.channel}
                      </div>
                    </TableCell>
                    <TableCell>{lead.rt}</TableCell>
                    <TableCell className="font-medium">{lead.name}</TableCell>
                    <TableCell>{getStatusBadge(lead.contactStatus)}</TableCell>
                    <TableCell className="max-w-xs truncate text-gray-400">{lead.description}</TableCell>
                    <TableCell className="text-sm text-gray-400">{lead.firstContact}</TableCell>
                    <TableCell className="text-sm text-gray-400">{lead.lastContact}</TableCell>
                    <TableCell>{lead.lastAgent}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="sm">
                          <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                          View
                        </Button>
                        <Button variant="secondary" size="sm">
                          <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                          Edit
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              itemsPerPage={itemsPerPage}
              totalItems={filteredAndSortedLeads.length}
            />
          )}
        </>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Lead"
        size="lg"
      >
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-800">
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Save Lead
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
