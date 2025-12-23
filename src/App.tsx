import { useMemo, useState } from "react";

type Service = { id: string; name: string; price: number };

const SERVICES: Service[] = [
  { id: "fast-track", name: "Быстрый проход", price: 3500 },
  { id: "extra-baggage", name: "Дополнительный багаж", price: 2800 },
  { id: "seat-selection", name: "Выбор места", price: 950 },
  { id: "lounge", name: "Бизнес-зал", price: 1900 },
  { id: "travel-insurance", name: "Страховка путешественника", price: 1200 },
];

const formatPrice = (value: number) =>
  new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(value);

export default function App() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const selectedServices = useMemo(
    () => SERVICES.filter((service) => selectedIds.includes(service.id)),
    [selectedIds]
  );

  const total = useMemo(
    () => selectedServices.reduce((sum, service) => sum + service.price, 0),
    [selectedServices]
  );

  const handleAdd = (serviceId: string) => {
    setSelectedIds((prev) => (prev.includes(serviceId) ? prev : [...prev, serviceId]));
  };

  const handleRemove = (serviceId: string) => {
    setSelectedIds((prev) => prev.filter((id) => id !== serviceId));
  };

  return (
    <div className="page">
      <header className="header">
        <div>
          <p className="description">Дополнительные услуги</p>
          <h1>Выберите нужное и оформите заказ</h1>
        </div>
        <div className="summary-card">
          <h2>Итого</h2>
          <div className="summary-list">
            {selectedServices.length === 0 ? (
              <p className="muted">Ничего не выбрано</p>
            ) : (
              selectedServices.map((service) => (
                <div key={service.id} className="summary-item">
                  <span>{service.name}</span>
                  <div className="summary-actions">
                    <span className="summary-price">{formatPrice(service.price)}</span>
                    <button
                      type="button"
                      className="ghost-button"
                      onClick={() => handleRemove(service.id)}
                    >
                      Удалить
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="summary-total">
            <span>Сумма</span>
            <strong>{formatPrice(total)}</strong>
          </div>
          <button type="button" className="primary-button" disabled={selectedServices.length === 0}>
            Оформить заказ
          </button>
        </div>
      </header>

      <main className="layout">
        <section className="section">
          <div className="section-header">
            <h2>Список услуг</h2>
          </div>
          <div className="services-grid">
            {SERVICES.map((service) => {
              const isSelected = selectedIds.includes(service.id);
              return (
                <article key={service.id} className="service-card">
                  <h3>{service.name}</h3>
                  <div className="service-footer">
                    <div className="price">{formatPrice(service.price)}</div>
                    <button
                      type="button"
                      className="secondary-button"
                      disabled={isSelected}
                      onClick={() => handleAdd(service.id)}
                    >
                      {isSelected ? "Добавлено" : "Добавить"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
