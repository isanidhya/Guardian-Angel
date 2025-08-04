'use client';

import { useState } from 'react';
import type { Contact } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

const initialContacts: Contact[] = [
  { id: '1', name: 'Mom', phone: '555-0101' },
  { id: '2', name: 'John (Partner)', phone: '555-0102' },
  { id: '3', name: 'Sarah (Friend)', phone: '555-0103' },
];

export default function ContactsPage() {
  const [contacts, setContacts] = useState<Contact[]>(initialContacts);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentContact, setCurrentContact] = useState<Partial<Contact>>({});

  const openDialog = (contact?: Contact) => {
    setCurrentContact(contact || {});
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (currentContact.id) {
      // Edit
      setContacts(contacts.map(c => c.id === currentContact.id ? { ...c, ...currentContact } as Contact : c));
    } else {
      // Add
      const newContact: Contact = {
        id: new Date().toISOString(),
        name: currentContact.name || '',
        phone: currentContact.phone || '',
      };
      setContacts([...contacts, newContact]);
    }
    setIsDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    setContacts(contacts.filter(c => c.id !== id));
  };
  
  return (
    <div className="space-y-6">
       <h1 className="text-3xl font-bold font-headline">Emergency Contacts</h1>
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Manage Contacts</CardTitle>
              <CardDescription>Add, edit, or remove your emergency contacts.</CardDescription>
            </div>
            <Button onClick={() => openDialog()}>
              <PlusCircle className="mr-2 h-4 w-4" /> Add Contact
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Phone Number</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {contacts.map((contact) => (
                <TableRow key={contact.id}>
                  <TableCell className="font-medium">{contact.name}</TableCell>
                  <TableCell>{contact.phone}</TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button variant="ghost" size="icon" onClick={() => openDialog(contact)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(contact.id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{currentContact.id ? 'Edit' : 'Add'} Contact</DialogTitle>
            <DialogDescription>
              Enter the details for your emergency contact.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" value={currentContact.name || ''} onChange={e => setCurrentContact({...currentContact, name: e.target.value})} />
            </div>
             <div className="grid gap-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" type="tel" value={currentContact.phone || ''} onChange={e => setCurrentContact({...currentContact, phone: e.target.value})} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>Save Contact</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
