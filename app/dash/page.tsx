"use client";
import { Header } from "@/components/header";
import { Sidebar } from "@/components/sidebar";
import { TrafficChart } from "@/components/traffic-chart";
import { Metrics } from "@/components/metrics";
import { ActiveServers } from "@/components/active-servers";
import Network from "@/components/network";
import { useEffect, useState } from "react";
import axios from "axios";
import { processData } from "../../components/utils/processData";
import { data } from "framer-motion/client";
import CPU from "@/components/cpu";
import { redirect } from "next/navigation";

export default function Dashboard() {
  const token = localStorage.getItem("login");
  if (!token) {
    redirect("/");
  }
  const [cpuData, setCpuData] = useState([]);
  const [memoryData, setMemoryData] = useState([]);
  const [diskData, setDiskData] = useState([]);
  const [networkData, setNetworkData] = useState([]);
  const [finalData, setFinalData] = useState({
    cpu: [],
    memory: [],
    disk: [],
  });

  // Function to fetch data
  const fetchData = async () => {
    try {
      const { data } = await axios.get("http://localhost:3000/metrics/data"); // Replace with your endpoint
      console.log("API Response:", data);

      // Destructure and handle the API response
      const { success, cpu, memory, disk, Network } = data;

      if (success) {
        setCpuData(cpu);
        setDiskData(disk);
        setMemoryData(memory);
        setNetworkData(Network);
      } else {
        console.error("API responded with success: false");
      }
    } catch (error: any) {
      console.error("Error fetching metrics data:", error.message);
    }
  };

  // Use effect to process data after fetching
  useEffect(() => {
    if (
      cpuData.length &&
      memoryData.length &&
      diskData.length
      // networkData.length
    ) {
      let dataProcessed: any = processData(
        cpuData,
        memoryData,
        diskData,
        // networkData,
      );
      setFinalData(dataProcessed);
      console.log(finalData.disk);
      console.log(finalData.cpu);
      console.log(finalData.memory);
      // console.log(finalData.network);
    }
  }, [cpuData, memoryData, diskData]);

  // Recursive function for data fetching every 5 seconds
  useEffect(() => {
    const recursiveFetch = async () => {
      await fetchData(); // Wait for the fetch to complete before moving on
      setTimeout(recursiveFetch, 30000); // Call the function again after 5 seconds
    };

    // Start the recursive fetching process
    recursiveFetch();
    // Cleanup function on unmount
    return () => {
      console.log("Cleaning up...");
    };
  }, []); // Empty dependency array to run the effect only once

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar className="hidden lg:block" />
      <div className="flex-1">
        <Header />
        <main className="p-4 md:p-6 space-y-6">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="col-span-2 h-60">
              <CPU data={finalData.cpu} />
              <div className="mt-10">
                <ActiveServers />
              </div>
            </div>
            <Metrics
              network={networkData}
              memory={finalData.memory}
              disk={finalData.disk}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
