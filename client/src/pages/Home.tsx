import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Trash2, Edit2, Plus } from "lucide-react";
import { APP_TITLE } from "@/const";

interface Cliente {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  endereco: string;
  dataCadastro: string;
}

export default function Home() {
  const [clientes, setClientes] = useState<Cliente[]>([
    {
      id: "1",
      nome: "João Silva",
      email: "joao@example.com",
      telefone: "(11) 98765-4321",
      endereco: "Rua A, 123 - São Paulo",
      dataCadastro: new Date().toLocaleDateString("pt-BR"),
    },
  ]);

  const [novoCliente, setNovoCliente] = useState<Omit<Cliente, "id" | "dataCadastro">>({
    nome: "",
    email: "",
    telefone: "",
    endereco: "",
  });

  const [editandoId, setEditandoId] = useState<string | null>(null);
  const [dialogAberto, setDialogAberto] = useState(false);

  const adicionarCliente = () => {
    if (!novoCliente.nome || !novoCliente.email) {
      alert("Por favor, preencha nome e email");
      return;
    }

    if (editandoId) {
      setClientes(
        clientes.map((c) =>
          c.id === editandoId
            ? { ...c, ...novoCliente }
            : c
        )
      );
      setEditandoId(null);
    } else {
      const cliente: Cliente = {
        id: Date.now().toString(),
        ...novoCliente,
        dataCadastro: new Date().toLocaleDateString("pt-BR"),
      };
      setClientes([...clientes, cliente]);
    }

    setNovoCliente({ nome: "", email: "", telefone: "", endereco: "" });
    setDialogAberto(false);
  };

  const editarCliente = (cliente: Cliente) => {
    setNovoCliente({
      nome: cliente.nome,
      email: cliente.email,
      telefone: cliente.telefone,
      endereco: cliente.endereco,
    });
    setEditandoId(cliente.id);
    setDialogAberto(true);
  };

  const deletarCliente = (id: string) => {
    if (confirm("Tem certeza que deseja deletar este cliente?")) {
      setClientes(clientes.filter((c) => c.id !== id));
    }
  };

  const abrirDialogNovo = () => {
    setEditandoId(null);
    setNovoCliente({ nome: "", email: "", telefone: "", endereco: "" });
    setDialogAberto(true);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">{APP_TITLE}</h1>
              <p className="text-sm text-muted-foreground">Gerenciamento de Clientes</p>
            </div>
            <Dialog open={dialogAberto} onOpenChange={setDialogAberto}>
              <DialogTrigger asChild>
                <Button onClick={abrirDialogNovo} className="gap-2">
                  <Plus className="w-4 h-4" />
                  Novo Cliente
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>
                    {editandoId ? "Editar Cliente" : "Adicionar Novo Cliente"}
                  </DialogTitle>
                  <DialogDescription>
                    Preencha os dados do cliente abaixo.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="nome">Nome *</Label>
                    <Input
                      id="nome"
                      placeholder="Nome completo"
                      value={novoCliente.nome}
                      onChange={(e) =>
                        setNovoCliente({ ...novoCliente, nome: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="email@example.com"
                      value={novoCliente.email}
                      onChange={(e) =>
                        setNovoCliente({ ...novoCliente, email: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="telefone">Telefone</Label>
                    <Input
                      id="telefone"
                      placeholder="(11) 98765-4321"
                      value={novoCliente.telefone}
                      onChange={(e) =>
                        setNovoCliente({ ...novoCliente, telefone: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="endereco">Endereço</Label>
                    <Input
                      id="endereco"
                      placeholder="Rua, número - Cidade"
                      value={novoCliente.endereco}
                      onChange={(e) =>
                        setNovoCliente({ ...novoCliente, endereco: e.target.value })
                      }
                    />
                  </div>
                  <div className="flex gap-2 justify-end pt-4">
                    <Button
                      variant="outline"
                      onClick={() => setDialogAberto(false)}
                    >
                      Cancelar
                    </Button>
                    <Button onClick={adicionarCliente}>
                      {editandoId ? "Salvar Alterações" : "Adicionar"}
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Lista de Clientes</CardTitle>
            <CardDescription>
              Total de {clientes.length} cliente{clientes.length !== 1 ? "s" : ""}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {clientes.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">Nenhum cliente cadastrado</p>
                <Button onClick={abrirDialogNovo}>Adicionar Primeiro Cliente</Button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nome</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Telefone</TableHead>
                      <TableHead>Endereço</TableHead>
                      <TableHead>Data Cadastro</TableHead>
                      <TableHead className="text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {clientes.map((cliente) => (
                      <TableRow key={cliente.id}>
                        <TableCell className="font-medium">{cliente.nome}</TableCell>
                        <TableCell>{cliente.email}</TableCell>
                        <TableCell>{cliente.telefone}</TableCell>
                        <TableCell>{cliente.endereco}</TableCell>
                        <TableCell>{cliente.dataCadastro}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => editarCliente(cliente)}
                            >
                              <Edit2 className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => deletarCliente(cliente.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
