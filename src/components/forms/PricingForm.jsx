import InputField from "./InputField.jsx";

const fields = [
  {
    id: "materialsCost",
    label: "Wood + Hardware",
    prefix: "$",
    help: "Boards, plywood, drawer slides, hinges, screws, brackets, fasteners, and project-specific parts.",
  },
  {
    id: "suppliesCost",
    label: "Supplies + Consumables",
    prefix: "$",
    help: "Glue, sandpaper, finish, rags, blades, bits, stain, brushes, tape, and small shop supplies used up during the job.",
  },
  {
    id: "laborHours",
    label: "Labor Hours",
    suffix: "hrs",
    step: "0.25",
    help: "Include milling, cutting, assembly, sanding, finishing, cleanup, messaging, and delivery prep.",
  },
  {
    id: "hourlyRate",
    label: "Your Hourly Rate",
    prefix: "$",
    help: "The hourly amount you want your time to be worth before profit is added.",
  },
  {
    id: "overheadPercent",
    label: "Overhead",
    suffix: "%",
    step: "1",
    help: "A cushion for shop rent, electricity, machine wear, mistakes, wasted material, software, fuel, and maintenance.",
  },
  {
    id: "profitMarginPercent",
    label: "Profit Margin",
    suffix: "%",
    step: "1",
    help: "The amount added above costs, labor, and overhead so the project is worth taking.",
  },
];

export default function PricingForm({ values, onChange }) {
  return (
    <form className="grid gap-5" onSubmit={(event) => event.preventDefault()}>
      {fields.map((field) => (
        <InputField
          key={field.id}
          id={field.id}
          label={field.label}
          value={values[field.id]}
          onChange={onChange}
          prefix={field.prefix}
          suffix={field.suffix}
          step={field.step}
          help={field.help}
        />
      ))}
    </form>
  );
}
