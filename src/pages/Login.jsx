import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase/config';
import { toast } from 'react-hot-toast';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast.success("¡Bienvenido, Johao!");
      navigate('/'); 
    } catch (error) {
      toast.error("Error al ingresar: Revisa tus credenciales");
      console.error(error);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-950 text-white p-4">
      <form 
        onSubmit={handleLogin} 
        className="bg-gray-900 p-8 rounded-2xl shadow-2xl border border-gray-800 w-full max-w-sm flex flex-col gap-6"
      >
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-blue-400">CitaCanina</h2>
          <p className="text-gray-400 mt-2">Inicia sesión como administrador</p>
        </div>
        
        <input 
          type="email" 
          placeholder="Correo electrónico" 
          onChange={(e) => setEmail(e.target.value)} 
          className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-blue-500 focus:outline-none transition" 
          required 
        />
        <input 
          type="password" 
          placeholder="Contraseña" 
          onChange={(e) => setPassword(e.target.value)} 
          className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-blue-500 focus:outline-none transition" 
          required 
        />
        <button 
          type="submit" 
          className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-lg font-bold transition duration-200 transform hover:scale-[1.02]"
        >
          Iniciar Sesión
        </button>
      </form>
    </div>
  );
}