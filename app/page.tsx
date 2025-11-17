import Select from "@/components/Select";

export default function Home() {
  const sampleOptions = [
    { label: "Page 1", value: "page1" },
    { label: "Page 2", value: "page2" },
    { label: "Page 3", value: "page3" },
    { label: "Page 4", value: "page4" },
    { label: "Page 5", value: "page5" },
  ];
  return (
    <div className="flex justify-center items-center w-full h-full min-h-screen">
      <div className="w-xl h-200 bg-white flex justify-center items-center">
        <Select options={sampleOptions} />
      </div>
    </div>
  );
}
