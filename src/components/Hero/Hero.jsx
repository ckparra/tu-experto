import React, { useState } from "react";
import emailjs from "@emailjs/browser";

export const Hero = () => {
  // Estado para capturar la información del formulario
  const [formData, setFormData] = useState({
    nombre: "",
    contacto: "",
    mensaje: "",
  });

  // Estado para controlar el estado de carga durante el envío
  const [loading, setLoading] = useState(false);

  // Función de scroll dinámico por ID
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Manejador de cambios en los inputs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Manejador del envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nombre || !formData.contacto) {
      alert("Por favor completa los campos principales.");
      return;
    }

    setLoading(true);

    // ============================================================
    // CONFIGURACIÓN DE EMAILJS
    // ============================================================
    const SERVICE_ID = "service_siefwus";
    const TEMPLATE_ID = "template_eoon6us";
    const PUBLIC_KEY = "bgzJPrPOgU0ZgAFat";
    // ============================================================

    // Parámetros que coinciden con tu plantilla
    const templateParams = {
      from_name: formData.nombre,
      reply_to: formData.contacto,
      message: formData.mensaje || "Sin mensaje adicional.",
    };

    // Envío del formulario
    emailjs
      .send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
      .then(
        (response) => {
          setLoading(false);
          alert(`¡Gracias ${formData.nombre}! Tu solicitud ha sido enviada con éxito.`);
          // Limpieza de campos
          setFormData({ nombre: "", contacto: "", mensaje: "" });
        },
        (err) => {
          setLoading(false);
          console.error("Error al enviar el correo:", err);
          alert("Hubo un problema al enviar tu mensaje. Por favor intentalo nuevamente.");
        }
      );
  };

  return (
    <div className="w-full">
      {/* SECCIÓN A: Hero principal */}
      <div id="inicio" className="bg-white p-8 md:p-12 lg:p-16 scroll-mt-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          {/* Columna Izquierda */}
          <div className="md:w-1/2 text-left">
            <h1 className="text-4xl md:text-5xl font-extrabold text-blue-950 mb-6 tracking-tight leading-tight">
              Avanza en tu Carrera Docente con el apoyo de un colega experto
            </h1>
            <p className="text-lg text-blue-900/80 mb-10 leading-relaxed max-w-xl">
              Acompañamiento personalizado para docentes que quieren preparar su
              proceso con claridad, método y confianza. Portafolio, ECFP,
              reflexión pedagógica y mejora de prácticas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              {/* Botón: Agenda orientación inicial */}
              <button
                onClick={() => scrollToSection("contacto")}
                className="bg-blue-950 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-900 transition-colors cursor-pointer"
              >
                Agenda una orientación inicial
              </button>
              {/* Botón: Conoce cómo funciona */}
              <button
                onClick={() => scrollToSection("servicios")}
                className="bg-white border-2 border-blue-950 text-blue-950 font-bold py-3 px-8 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Conoce cómo funciona
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-6 text-sm text-blue-950 font-medium">
              <div className="flex items-center gap-2">
                <i className="bi bi-check-circle-fill text-emerald-600 text-base"></i>
                Mentoría individual
              </div>
              <div className="flex items-center gap-2">
                <i className="bi bi-check-circle-fill text-emerald-600 text-base"></i>
                Talleres para colegios
              </div>
              <div className="flex items-center gap-2">
                <i className="bi bi-check-circle-fill text-emerald-600 text-base"></i>
                Enfoque práctico
              </div>
            </div>
          </div>

          {/* Columna Derecha: Tarjeta de Ruta */}
          <div className="md:w-1/2 p-4 md:p-8">
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 shadow-lg">
              <h2 className="text-2xl font-bold text-blue-950 mb-8 tracking-tight">
                Ruta Portafolio con Mentoría
              </h2>

              <div className="relative space-y-8">
                <div className="absolute left-[15px] top-4 bottom-4 w-0.5 bg-emerald-600 z-0"></div>

                {[
                  {
                    num: 1,
                    icon: "bi-search",
                    title: "Diagnóstico inicial",
                    text: "Analizamos tu etapa actual, objetivos y evidencias disponibles.",
                  },
                  {
                    num: 2,
                    icon: "bi-clipboard-check",
                    title: "Plan de acompañamiento",
                    text: "Diseñamos tu ruta clara y realista, paso a paso.",
                  },
                  {
                    num: 3,
                    icon: "bi-people",
                    title: "Sesiones de mentoría",
                    text: "Acompañamiento 1:1 para desarrollar y mejorar tu trabajo.",
                  },
                  {
                    num: 4,
                    icon: "bi-check-lg",
                    title: "Revisión y seguimiento",
                    text: "Retroalimentación experta para fortalecer tu portafolio.",
                  },
                ].map((step) => (
                  <div
                    key={step.num}
                    className="flex items-start gap-4 relative z-10"
                  >
                    <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">
                      {step.num}
                    </div>

                    <i
                      className={`${step.icon} text-emerald-600 text-xl mt-1 flex-shrink-0`}
                    ></i>

                    <div className="flex-1">
                      <h4 className="font-semibold text-blue-950 text-base">
                        {step.title}
                      </h4>
                      <p className="text-xs text-blue-900/70 mt-0.5 leading-relaxed">
                        {step.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200 pt-6">
                <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center text-center flex-1 w-full">
                  <i className="bi bi-person-fill text-emerald-600 text-2xl mb-1"></i>
                  <span className="text-xl font-bold text-emerald-600">1:1</span>
                  <span className="text-xs text-blue-950 font-medium mt-1">
                    Acompañamiento personalizado
                  </span>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center text-center flex-1 w-full">
                  <i className="bi bi-mortarboard-fill text-blue-950 text-2xl mb-1"></i>
                  <span className="text-xl font-bold text-blue-950">100%</span>
                  <span className="text-xs text-blue-950 font-medium mt-1">
                    Enfoque aplicado al aula
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECCIÓN B: Método */}
      <div id="metodo" className="bg-white p-8 md:p-12 lg:p-16 border-t border-slate-100 shadow-inner scroll-mt-20">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-950">
              Nuestro Método
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
            <div className="flex flex-col md:flex-row items-center gap-4">
              <i className="bi bi-lightbulb text-emerald-600 text-5xl"></i>
              <div>
                <h3 className="text-xl font-bold text-blue-950">Claridad</h3>
                <p className="text-sm text-blue-900/70 mt-1 leading-relaxed">
                  Comprende cada etapa del proceso con orientación experta y
                  ejemplos concretos.
                </p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-4">
              <i className="bi bi-clipboard-data text-emerald-600 text-5xl"></i>
              <div>
                <h3 className="text-xl font-bold text-blue-950">Método</h3>
                <p className="text-sm text-blue-900/70 mt-1 leading-relaxed">
                  Una ruta probada que organiza tu trabajo y te hace avanzar con
                  foco y eficiencia.
                </p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-4">
              <i className="bi bi-shield-check text-emerald-600 text-5xl"></i>
              <div>
                <h3 className="text-xl font-bold text-blue-950">Confianza</h3>
                <p className="text-sm text-blue-900/70 mt-1 leading-relaxed">
                  Te acompañamos con cercanía, retroalimentación y experiencia
                  real en el sistema.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECCIÓN C: Servicios */}
      <div id="servicios" className="bg-white p-8 md:p-12 lg:p-16 border-t border-slate-100 scroll-mt-20">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-blue-950 mb-2">
            Apoyo experto para docentes e instituciones educativas
          </h2>
          <p className="text-sm text-blue-900/70 mb-12">
            Servicios flexibles y adaptados a tus necesidades, para que avances
            con seguridad en tu desarrollo profesional.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "bi-briefcase",
                title: "Preparación Carrera Docente",
                text: "Te guiamos en cada etapa del proceso de evaluación docente: portafolio, ECFP y entrevistas.",
              },
              {
                icon: "bi-folder-check",
                title: "Apoyo Portafolio Docente",
                text: "Acompañamiento para diseñar, redactar y mejorar tu portafolio con foco y calidad.",
              },
              {
                icon: "bi-vector-pen",
                title: "Mentoría pedagógica",
                text: "Sesiones 1:1 para fortalecer tu práctica, reflexión pedagógica y liderazgo en el aula.",
              },
              {
                icon: "bi-building",
                title: "Programas para colegios",
                text: "Talleres y acompañamiento para equipos docentes e instituciones educativas.",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-md flex flex-col items-center text-center"
              >
                <i
                  className={`bi ${service.icon} text-emerald-600 text-3xl mb-4`}
                ></i>
                <h4 className="font-semibold text-blue-950 mb-2">
                  {service.title}
                </h4>
                <p className="text-xs text-blue-900/70 leading-relaxed">
                  {service.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECCIÓN D: Equipo Experto */}
      <div id="equipo" className="bg-blue-950 p-8 md:p-12 lg:p-16 border-t-2 border-white/10 shadow-2xl relative overflow-hidden scroll-mt-20">
        <div className="max-w-7xl mx-auto relative z-10 text-center md:text-left space-y-6">
          <span className="inline-block bg-emerald-600/10 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full border border-emerald-600/20">
            De un colega a otro
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mx-auto md:mx-0">
            Mentoría basada en experiencia docente y conocimiento del sistema
          </h2>
          <p className="text-base text-slate-200 leading-relaxed max-w-2xl mx-auto md:mx-0">
            Somos docentes como tú. Conocemos los desafíos del aula y del
            sistema porque los vivimos día a día. Te acompañamos con cercanía,
            criterio y experiencia para que logres tus metas profesionales.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 max-w-4xl mx-auto md:mx-0">
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-lg flex items-center gap-4">
              <i className="bi bi-award text-emerald-600 text-4xl flex-shrink-0"></i>
              <div>
                <h4 className="font-bold text-blue-950 text-sm leading-relaxed">
                  Credencial LEVEL:
                </h4>
                <p className="font-semibold text-blue-900 text-sm">
                  Docente Experto II
                </p>
                <p className="text-xs text-blue-900/70 mt-1 leading-relaxed">
                  Experiencia y actualización reconocida en el sistema
                  educativo.
                </p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-lg flex items-center gap-4">
              <i className="bi bi-person-lines-fill text-emerald-600 text-4xl flex-shrink-0"></i>
              <div>
                <h4 className="font-bold text-blue-950 text-sm leading-relaxed">
                  Enfoque:
                </h4>
                <p className="font-semibold text-blue-900 text-sm leading-relaxed">
                  Práctico, cercano y personalizado
                </p>
                <p className="text-xs text-blue-900/70 mt-1 leading-relaxed">
                  Acompañamiento adaptado a tus fechas, desafíos y realidad.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECCIÓN E: Preguntas Frecuentes */}
      <div className="bg-slate-50 p-8 md:p-12 lg:p-16 border-t border-slate-100 shadow-inner">
        <div className="max-w-7xl mx-auto text-center space-y-12">
          <h3 className="text-2xl md:text-3xl font-bold text-blue-950 tracking-tight">
            Respuestas claras antes de comenzar
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {[
              {
                title: "¿Esto reemplaza mi trabajo personal?",
                text: "No. Te entregamos orientación experta y herramientas para que tú desarrolles tus evidencias con autonomía y sentido.",
              },
              {
                title: "¿Sirve para docentes de distintos niveles?",
                text: "Sí. Acompañamos a docentes de educación parvularia, básica, media y técnico profesional, en todas las etapas del proceso.",
              },
              {
                title: "¿Pueden apoyar a colegios completos?",
                text: "Sí. Diseñamos programas y talleres para equipos docentes, adaptados a tus objetivos del establecimiento.",
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl border border-slate-100 shadow-md flex items-start gap-4 hover:shadow-lg transition-shadow"
              >
                <i className="bi bi-question-circle text-emerald-600 text-3xl mt-1 flex-shrink-0"></i>
                <div className="flex-1 space-y-2">
                  <h4 className="font-semibold text-blue-950">{faq.title}</h4>
                  <p className="text-sm text-blue-900/80 leading-relaxed">
                    {faq.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECCIÓN F: Formulario de Contacto */}
      <div id="contacto" className="bg-blue-950 p-8 md:p-12 lg:p-16 border-t-2 border-white/10 shadow-2xl relative overflow-hidden scroll-mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start relative z-10">
          <div className="md:col-span-5 text-left space-y-6">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mx-auto md:mx-0">
              Agenda una orientación inicial y conversemos tu caso
            </h2>
            <p className="text-base text-slate-200 leading-relaxed max-w-xl mx-auto md:mx-0">
              Cuéntanos en qué etapa estás y qué necesitas preparar. Te
              responderemos a la brevedad y agendaremos tu mejor hora.
            </p>
            <div className="space-y-3 pt-2 text-sm text-white font-medium">
              <div className="flex items-center gap-2">
                <i className="bi bi-check-circle-fill text-emerald-400 text-lg flex-shrink-0"></i>
                <span>Respuesta el mismo día hábil</span>
              </div>
              <div className="flex items-center gap-2">
                <i className="bi bi-check-circle-fill text-emerald-400 text-lg flex-shrink-0"></i>
                <span>Sin compromiso</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            {/* Formulario */}
            <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-2xl border border-slate-100 shadow-xl space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  placeholder="Nombre"
                  className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-colors"
                  required
                />
                <input
                  type="text"
                  name="contacto"
                  value={formData.contacto}
                  onChange={handleChange}
                  placeholder="Correo o teléfono"
                  className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-colors"
                  required
                />
              </div>
              <textarea
                name="mensaje"
                value={formData.mensaje}
                onChange={handleChange}
                placeholder="¿Qué necesitas preparar?"
                rows="3"
                className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-colors"
              ></textarea>
              
              <div className="pt-1">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2.5 bg-emerald-600 text-white font-bold py-3.5 px-6 rounded-lg hover:bg-emerald-700 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <i className="bi bi-send text-lg"></i>
                  <span>{loading ? "Enviando..." : "Enviar solicitud"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;