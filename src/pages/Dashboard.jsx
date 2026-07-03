import { useState, useEffect } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase/config';
import { obtenerCitas, crearCita, borrarCita } from '../services/citasService';
import { toast } from 'react-hot-toast';

// Configuración de español para el calendario
moment.locale('es');
const localizer = momentLocalizer(moment);

export default function Dashboard() {
  const [events, setEvents] = useState([]);
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();

  const cargarCitas = async () => {
    const data = await obtenerCitas();
    const formattedEvents = data.map(cita => ({
      id: cita.id,
      title: `${cita.nombrePerro} (${cita.raza}) - ${cita.dueno}`,
      start: new Date(cita.fecha + 'T00:00:00'),
      end: new Date(cita.fecha + 'T00:00:00'),
    }));
    setEvents(formattedEvents);
  };

  useEffect(() => { cargarCitas(); }, []);

  const onSubmit = async (data) => {
    try {
      await crearCita(data);
      const mensaje = `Hola ${data.dueno}, confirmamos la cita para ${data.nombrePerro} (${data.raza}) el día ${data.fecha}. ¡Te esperamos en CitaCanina!`;
      const urlWhatsApp = `https://wa.me/${data.telefono.replace(/\D/g, '')}?text=${encodeURIComponent(mensaje)}`;
      
      toast.success("¡Cita agendada!");
      window.open(urlWhatsApp, "_blank");
      reset();
      cargarCitas();
    } catch (error) {
      toast.error("Error al guardar la cita");
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-blue-400">Dashboard CitaCanina</h1>
          <button 
            onClick={() => signOut(auth).then(() => navigate('/login'))} 
            className="text-gray-400 hover:text-red-400 transition"
          >
            Cerrar Sesión
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Formulario a la izquierda */}
          <form onSubmit={handleSubmit(onSubmit)} className="bg-gray-900 p-6 rounded-2xl border border-gray-800 h-fit">
            <h2 className="text-xl font-bold mb-4 text-blue-300">Agendar Nueva Cita</h2>
            
            <input {...register("nombrePerro")} placeholder="Nombre del perrito" className="w-full p-3 mb-3 rounded-lg bg-gray-800 border border-gray-700" required />
            
            {/* Nuevo campo de Raza */}
            <input {...register("raza")} placeholder="Raza del perro" className="w-full p-3 mb-3 rounded-lg bg-gray-800 border border-gray-700" required />
            
            <input {...register("dueno")} placeholder="Nombre del dueño" className="w-full p-3 mb-3 rounded-lg bg-gray-800 border border-gray-700" required />
            
            <input {...register("telefono")} placeholder="WhatsApp (57310...)" className="w-full p-3 mb-3 rounded-lg bg-gray-800 border border-gray-700" required />
            
            <input type="date" {...register("fecha")} className="w-full p-3 mb-4 rounded-lg bg-gray-800 border border-gray-700" required />
            
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 py-3 rounded-lg font-bold transition">
              Agendar y Notificar
            </button>
          </form>

          {/* Calendario a la derecha */}
          <div className="lg:col-span-2 bg-gray-900 p-6 rounded-2xl border border-gray-800 h-[600px]">
            <Calendar
              localizer={localizer}
              events={events}
              views={['month']}
              className="my-custom-calendar"
              onSelectEvent={(event) => {
                if (window.confirm(`¿Borrar la cita de ${event.title}?`)) {
                  borrarCita(event.id).then(cargarCitas);
                }
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}