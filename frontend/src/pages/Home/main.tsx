export const HomePage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="text-center max-w-2xl">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Bem-vindo ao iSenhas</h2>
        <p className="text-lg text-gray-600 mb-8">
          Sistema de validação de senhas que ajuda você a criar senhas mais seguras.
        </p>
        <div className="bg-white rounded-lg shadow-md p-8">
          <p className="text-gray-700">Insira sua senha para validar o nível de segurança.</p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
