"use client"

import React, { useState, ChangeEvent, FormEvent, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { DollarSign, RefreshCw, Upload, ChevronDown, X, Brain, Save } from "lucide-react"

interface CarDetails {
    images: File[]
    imageUrls: string[]
    Model: string
    "Engine CC": number
    "Year Released": string
    "Mileage per KM": number
    "Horse Power": number
    Transmission: string
    "Registration Date": string
    "Principal Warranty": string
    "Fuel Type": string
    "Fuel Consumption per KM": number
    "Torque RPM": number
    Cylinders: number
    Seat: number
    "Price RM": number
    "Original Price RM": number
    "Discounted Price RM": number
    Engine: string
    Drivetrain: string
    "Exterior Color": string
    "Interior Color": string
    Accident: string
    "Previous Owner": number
    "Service Records": string
    "Inspection Score": {
        Front: {
            score: number;
            pic: File | null;
            preview: string;
            loading: boolean;
            processedImage?: string; // Add this
        }
        Right: {
            score: number;
            pic: File | null;
            preview: string;
            loading: boolean;
            processedImage?: string;
        }
        Left: {
            score: number;
            pic: File | null;
            preview: string;
            loading: boolean;
            processedImage?: string;
        }
        Back: {
            score: number;
            pic: File | null;
            preview: string;
            loading: boolean;
            processedImage?: string;
        }
    }
}

const initialDetails: CarDetails = {
    images: [],
    imageUrls: [],
    Model: "",
    "Engine CC": 0,
    "Year Released": "",
    "Mileage per KM": 0,
    "Horse Power": 0,
    Transmission: "",
    "Registration Date": "",
    "Principal Warranty": "No",
    "Fuel Type": "",
    "Fuel Consumption per KM": 0,
    "Torque RPM": 0,
    Cylinders: 0,
    Seat: 5,
    "Price RM": 0,
    "Original Price RM": 0,
    "Discounted Price RM": 0,
    Engine: "",
    Drivetrain: "",
    "Exterior Color": "",
    "Interior Color": "",
    Accident: "No",
    "Previous Owner": 1,
    "Service Records": "",
    "Inspection Score": {
        Front: { score: 0, pic: null, preview: "", loading: false },
        Right: { score: 0, pic: null, preview: "", loading: false },
        Left: { score: 0, pic: null, preview: "", loading: false },
        Back: { score: 0, pic: null, preview: "", loading: false }
    }
}

export function SellCarPage() {
    const [details, setDetails] = useState<CarDetails>(initialDetails)
    const [estimatedPrice, setEstimatedPrice] = useState<number | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitMessage, setSubmitMessage] = useState('')
    const fileInputRefs = {
        Front: useRef<HTMLInputElement>(null),
        Right: useRef<HTMLInputElement>(null),
        Left: useRef<HTMLInputElement>(null),
        Back: useRef<HTMLInputElement>(null)
    }

    const handleInputChange = (
        e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target

        setDetails(prev => ({
            ...prev,
            [name]: name === "Engine CC" || name === "Mileage per KM" || name === "Horse Power" ||
                name === "Fuel Consumption per KM" ? parseFloat(value) || 0 : name === "Torque RPM" || name === "Cylinders" ||
                name === "Seat" || name === "Price RM" || name === "Original Price RM" ||
                name === "Discounted Price RM" || name === "Previous Owner"
                ? parseInt(value) || 0
                : value
        }))
    }

    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files)
            setDetails((prev) => ({
                ...prev,
                images: files,
                imageUrls: files.map((file) => URL.createObjectURL(file)),
            }))
        }
    }

    const handleInspectionImageChange = (side: string, e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0]
            const previewUrl = URL.createObjectURL(file)

            setDetails(prev => ({
                ...prev,
                "Inspection Score": {
                    ...prev["Inspection Score"],
                    [side as keyof typeof prev["Inspection Score"]]: {
                        ...prev["Inspection Score"][side as keyof typeof prev["Inspection Score"]],
                        pic: file,
                        preview: previewUrl,
                        score: 0 // Reset score when new image is uploaded
                    }
                }
            }))
        }
    }

    const removeInspectionImage = (side: string) => {
        setDetails(prev => ({
            ...prev,
            "Inspection Score": {
                ...prev["Inspection Score"],
                [side as keyof typeof prev["Inspection Score"]]: {
                    ...prev["Inspection Score"][side as keyof typeof prev["Inspection Score"]],
                    pic: null,
                    preview: "",
                    score: 0
                }
            }
        }))

        // Reset the file input
        if (fileInputRefs[side as keyof typeof fileInputRefs].current) {
            fileInputRefs[side as keyof typeof fileInputRefs].current!.value = ""
        }
    }

    const predictInspectionScore = async (side: string) => {
        const sideData = details["Inspection Score"][side as keyof typeof details["Inspection Score"]];

        if (!sideData.pic) {
            alert("Please upload an image first");
            return;
        }

        // Set loading state
        setDetails(prev => ({
            ...prev,
            "Inspection Score": {
                ...prev["Inspection Score"],
                [side]: {
                    ...prev["Inspection Score"][side as keyof typeof prev["Inspection Score"]],
                    loading: true
                }
            }
        }));

        try {
            // Create form data to send the image
            const formData = new FormData();
            formData.append("image", sideData.pic);
            formData.append("side", side);

            // Send the image to your model API endpoint
            const response = await fetch("/api/predict-inspection", {
                method: "POST",
                body: formData,
            });

            if (!response.ok) {
                throw new Error("Prediction failed");
            }

            const data = await response.json();
            const score = data.score;
            const processedImage = data.processed_image;

            // Update the score and processed image in state
            setDetails(prev => ({
                ...prev,
                "Inspection Score": {
                    ...prev["Inspection Score"],
                    [side]: {
                        ...prev["Inspection Score"][side as keyof typeof prev["Inspection Score"]],
                        score: score,
                        loading: false,
                        processedImage: processedImage || null
                    }
                }
            }));
        } catch (error) {
            console.error("Error predicting inspection score:", error);
            alert("Failed to predict inspection score. Please try again.");

            // Reset loading state on error
            setDetails(prev => ({
                ...prev,
                "Inspection Score": {
                    ...prev["Inspection Score"],
                    [side]: {
                        ...prev["Inspection Score"][side as keyof typeof prev["Inspection Score"]],
                        loading: false
                    }
                }
            }));
        }
    };

    const handleReset = () => {
        setDetails(initialDetails)
        setEstimatedPrice(null)
        setSubmitMessage('')

        // Reset all file inputs
        Object.values(fileInputRefs).forEach(ref => {
            if (ref.current) ref.current.value = ""
        })
    }

    const handleCalculatePrice = (e: FormEvent) => {
        e.preventDefault()

        // More sophisticated fake price estimation
        const basePrice = details["Original Price RM"] || 80000
        const year = details["Year Released"] ? new Date(details["Year Released"]).getFullYear() : 2024
        const currentYear = new Date().getFullYear()
        const age = currentYear - year

        // Calculate average inspection score
        const inspectionScores = Object.values(details["Inspection Score"]).map(side => side.score)
        const avgInspectionScore = inspectionScores.reduce((sum, score) => sum + score, 0) /
            (inspectionScores.filter(score => score > 0).length || 1)

        // Factors affecting price
        const ageDepreciation = age * 5000
        const mileageDepreciation = Math.floor(details["Mileage per KM"] / 10000) * 2000
        const accidentPenalty = details.Accident === "Yes" ? 10000 : 0
        const ownerPenalty = (details["Previous Owner"] - 1) * 5000
        const inspectionBonus = (avgInspectionScore - 70) * 500 // Higher score increases value

        // Calculate final price
        const price = Math.max(
            5000, // Minimum price
            basePrice -
            ageDepreciation -
            mileageDepreciation -
            accidentPenalty -
            ownerPenalty +
            inspectionBonus
        )

        setEstimatedPrice(price)
        setSubmitMessage('') // Clear previous submit message when price is recalculated
    }

    const handleSaveToDB = async () => {
        if (!estimatedPrice) {
            alert("Please calculate the price first");
            return;
        }

        setIsSubmitting(true);
        setSubmitMessage('');

        try {
            // Prepare the data with processed images
            const submissionData = {
                Model: details.Model,
                Pic_1: details.imageUrls[0] || "/public/default-car.jpg",
                Pic_2: details.imageUrls[1] || "/public/default-car.jpg",
                "Engine CC": details["Engine CC"],
                "Year Released": details["Year Released"],
                "Mileage per KM": details["Mileage per KM"],
                "Horse Power": details["Horse Power"],
                Transmission: details.Transmission,
                "Registration Date": details["Registration Date"],
                "Principal Warranty": details["Principal Warranty"],
                "Fuel Type": details["Fuel Type"],
                "Fuel Consumption per KM": details["Fuel Consumption per KM"],
                "Torque RPM": details["Torque RPM"],
                Cylinders: details.Cylinders,
                Seat: details.Seat,
                "Price RM": estimatedPrice,
                Engine: details.Engine,
                Drivetrain: details.Drivetrain,
                "Exterior Color": details["Exterior Color"],
                "Interior Color": details["Interior Color"],
                Accident: details.Accident,
                "Previous Owner": details["Previous Owner"],
                "Service Records": details["Service Records"],
                "Inspection Score": {
                    Front: {
                        score: details["Inspection Score"].Front.score,
                        pic: details["Inspection Score"].Front.processedImage ||
                            details["Inspection Score"].Front.preview ||
                            "/public/default-inspection.jpg"
                    },
                    Right: {
                        score: details["Inspection Score"].Right.score,
                        pic: details["Inspection Score"].Right.processedImage ||
                            details["Inspection Score"].Right.preview ||
                            "/public/default-inspection.jpg"
                    },
                    Left: {
                        score: details["Inspection Score"].Left.score,
                        pic: details["Inspection Score"].Left.processedImage ||
                            details["Inspection Score"].Left.preview ||
                            "/public/default-inspection.jpg"
                    },
                    Back: {
                        score: details["Inspection Score"].Back.score,
                        pic: details["Inspection Score"].Back.processedImage ||
                            details["Inspection Score"].Back.preview ||
                            "/public/default-inspection.jpg"
                    }
                }
            };

            const response = await fetch('/api/submit-car', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(submissionData),
            });

            const result = await response.json();

            if (result.success) {
                setSubmitMessage('Car data saved successfully to database!');
            } else {
                setSubmitMessage('Failed to save car data. Please try again.');
            }
        } catch (error) {
            console.error('Error submitting car:', error);
            setSubmitMessage('An error occurred. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section
            className="min-h-screen flex items-center justify-center px-4 pt-16 bg-cover bg-center"
            style={{ backgroundImage: "url()" }}
        >
            <div className="max-w-6xl w-full mx-auto space-y-8">
                {/* 1. Upload Images */}
                <Card className="backdrop-blur-xl bg-white/20 dark:bg-black/50 shadow-2xl border-white/30 dark:border-white/10 rounded-2xl">
                    <CardContent className="p-8">
                        <h2 className="text-2xl font-bold mb-6 text-center">Upload Car Images</h2>
                        <label className="cursor-pointer flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-white/40 rounded-2xl bg-white/10 backdrop-blur-md hover:bg-white/20 transition">
                            <Upload className="h-10 w-10 text-blue-500 mb-2" />
                            <span className="text-sm text-muted-foreground">
                                Click to upload car images
                            </span>
                            <input
                                type="file"
                                accept="image/*"
                                multiple
                                onChange={handleImageChange}
                                className="hidden"
                            />
                        </label>
                        {details.imageUrls.length > 0 && (
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
                                {details.imageUrls.map((url, idx) => (
                                    <img
                                        key={idx}
                                        src={url}
                                        alt={`Car Preview ${idx + 1}`}
                                        className="w-full h-40 object-cover rounded-xl shadow-md"
                                    />
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* 2. Car Details Form */}
                <Card className="backdrop-blur-xl bg-white/20 dark:bg-black/50 shadow-2xl border-white/30 dark:border-white/10 rounded-2xl">
                    <CardContent className="p-8">
                        <h2 className="text-2xl font-bold mb-6 text-center">Car Details</h2>
                        <form onSubmit={handleCalculatePrice} className="space-y-8">
                            {/* Basic Information */}
                            <div>
                                <h3 className="text-lg font-semibold mb-4 border-b pb-2">Basic Information</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Model</label>
                                        <Input placeholder="e.g. 2017 Honda City V i-VTEC" name="Model" value={details.Model} onChange={handleInputChange} className="h-12 rounded-xl bg-white/60 dark:bg-black/50 border-0 placeholder:text-gray-500" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Year Released</label>
                                        <Input type="date" name="Year Released" value={details["Year Released"]} onChange={handleInputChange} className="h-12 rounded-xl bg-white/60 dark:bg-black/50 border-0 placeholder:text-gray-500" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Registration Date</label>
                                        <Input type="date" name="Registration Date" value={details["Registration Date"]} onChange={handleInputChange} className="h-12 rounded-xl bg-white/60 dark:bg-black/50 border-0 placeholder:text-gray-500" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Exterior Color</label>
                                        <Input placeholder="e.g. White" name="Exterior Color" value={details["Exterior Color"]} onChange={handleInputChange} className="h-12 rounded-xl bg-white/60 dark:bg-black/50 border-0 placeholder:text-gray-500" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Interior Color</label>
                                        <Input placeholder="e.g. Black" name="Interior Color" value={details["Interior Color"]} onChange={handleInputChange} className="h-12 rounded-xl bg-white/60 dark:bg-black/50 border-0 placeholder:text-gray-500" />
                                    </div>
                                </div>
                            </div>

                            {/* Technical Specifications */}
                            <div>
                                <h3 className="text-lg font-semibold mb-4 border-b pb-2">Technical Specifications</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Engine CC</label>
                                        <Input type="number" placeholder="e.g. 1.5" name="Engine CC" value={details["Engine CC"]} onChange={handleInputChange} className="h-12 rounded-xl bg-white/60 dark:bg-black/50 border-0 placeholder:text-gray-500" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Horse Power</label>
                                        <Input type="number" placeholder="e.g. 100000" name="Horse Power" value={details["Horse Power"]} onChange={handleInputChange} className="h-12 rounded-xl bg-white/60 dark:bg-black/50 border-0 placeholder:text-gray-500" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Transmission</label>
                                        <Input placeholder="e.g. Automatic" name="Transmission" value={details.Transmission} onChange={handleInputChange} className="h-12 rounded-xl bg-white/60 dark:bg-black/50 border-0 placeholder:text-gray-500" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Fuel Type</label>
                                        <Input placeholder="e.g. Petrol" name="Fuel Type" value={details["Fuel Type"]} onChange={handleInputChange} className="h-12 rounded-xl bg-white/60 dark:bg-black/50 border-0 placeholder:text-gray-500" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Fuel Consumption per KM</label>
                                        <Input type="number" step="0.1" placeholder="e.g. 5.7" name="Fuel Consumption per KM" value={details["Fuel Consumption per KM"]} onChange={handleInputChange} className="h-12 rounded-xl bg-white/60 dark:bg-black/50 border-0 placeholder:text-gray-500" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Torque RPM</label>
                                        <Input type="number" placeholder="e.g. 4600" name="Torque RPM" value={details["Torque RPM"]} onChange={handleInputChange} className="h-12 rounded-xl bg-white/60 dark:bg-black/50 border-0 placeholder:text-gray-500" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Cylinders</label>
                                        <Input type="number" placeholder="e.g. 4" name="Cylinders" value={details.Cylinders} onChange={handleInputChange} className="h-12 rounded-xl bg-white/60 dark:bg-black/50 border-0 placeholder:text-gray-500" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Seats</label>
                                        <Input type="number" placeholder="e.g. 5" name="Seat" value={details.Seat} onChange={handleInputChange} className="h-12 rounded-xl bg-white/60 dark:bg-black/50 border-0 placeholder:text-gray-500" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Engine</label>
                                        <Input placeholder="e.g. 1.5L i-VTEC" name="Engine" value={details.Engine} onChange={handleInputChange} className="h-12 rounded-xl bg-white/60 dark:bg-black/50 border-0 placeholder:text-gray-500" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Drivetrain</label>
                                        <Input placeholder="e.g. FWD" name="Drivetrain" value={details.Drivetrain} onChange={handleInputChange} className="h-12 rounded-xl bg-white/60 dark:bg-black/50 border-0 placeholder:text-gray-500" />
                                    </div>
                                </div>
                            </div>

                            {/* Vehicle History */}
                            <div>
                                <h3 className="text-lg font-semibold mb-4 border-b pb-2">Vehicle History</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Mileage per KM</label>
                                        <Input type="number" placeholder="e.g. 14" name="Mileage per KM" value={details["Mileage per KM"]} onChange={handleInputChange} className="h-12 rounded-xl bg-white/60 dark:bg-black/50 border-0 placeholder:text-gray-500" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Previous Owners</label>
                                        <Input type="number" placeholder="e.g. 1" name="Previous Owner" value={details["Previous Owner"]} onChange={handleInputChange} className="h-12 rounded-xl bg-white/60 dark:bg-black/50 border-0 placeholder:text-gray-500" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Accident</label>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button
                                                    variant="ghost"
                                                    className="h-12 rounded-xl bg-white/60 dark:bg-black/50 border-0 placeholder:text-gray-500 w-full text-foreground/80"
                                                >
                                                    {details.Accident} <ChevronDown className="ml-auto h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                <DropdownMenuItem onClick={() => setDetails(prev => ({ ...prev, Accident: "No" }))}>
                                                    No
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => setDetails(prev => ({ ...prev, Accident: "Yes" }))}>
                                                    Yes
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Principal Warranty</label>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button
                                                    variant="ghost"
                                                    className="h-12 rounded-xl bg-white/60 dark:bg-black/50 border-0 placeholder:text-gray-500 w-full text-foreground/80"
                                                >
                                                    {details["Principal Warranty"]} <ChevronDown className="ml-auto h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                <DropdownMenuItem onClick={() => setDetails(prev => ({ ...prev, "Principal Warranty": "No" }))}>
                                                    No
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => setDetails(prev => ({ ...prev, "Principal Warranty": "Yes" }))}>
                                                    Yes
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Service Records</label>
                                        <Input placeholder="e.g. Full" name="Service Records" value={details["Service Records"]} onChange={handleInputChange} className="h-12 rounded-xl bg-white/60 dark:bg-black/50 border-0 placeholder:text-gray-500" />
                                    </div>
                                </div>
                            </div>

                            {/* Inspection Photos */}
                            <div>
                                <h3 className="text-lg font-semibold mb-4 border-b pb-2">Inspection Photos</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {["Front", "Right", "Left", "Back"].map((side) => (
                                        <div key={side} className="space-y-2">
                                            <label className="text-sm font-medium">{side} Photo</label>

                                            {details["Inspection Score"][side as keyof typeof details["Inspection Score"]].preview ? (
                                                <div className="relative w-full h-64 bg-gray-100 dark:bg-gray-800 rounded-xl overflow-hidden">
                                                    {/* Show processed image if available, otherwise show original */}
                                                    {details["Inspection Score"][side as keyof typeof details["Inspection Score"]].processedImage ? (
                                                        <img
                                                            src={details["Inspection Score"][side as keyof typeof details["Inspection Score"]].processedImage}
                                                            alt={`${side} inspection analysis`}
                                                            className="w-full h-full object-contain"
                                                        />
                                                    ) : (
                                                        <img
                                                            src={details["Inspection Score"][side as keyof typeof details["Inspection Score"]].preview}
                                                            alt={`${side} inspection`}
                                                            className="w-full h-full object-contain"
                                                        />
                                                    )}

                                                    <div className="absolute top-2 right-2 flex gap-2">
                                                        <Button
                                                            type="button"
                                                            onClick={() => removeInspectionImage(side)}
                                                            className="h-8 w-8 rounded-full bg-red-500/80 hover:bg-red-600 p-0"
                                                        >
                                                            <X className="h-4 w-4" />
                                                        </Button>
                                                    </div>

                                                    {/* Score prediction button and display */}
                                                    <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between bg-black/70 p-2 rounded-lg">
                                                        <span className="text-white text-sm font-medium">
                                                            Score: {details["Inspection Score"][side as keyof typeof details["Inspection Score"]].score || "Not predicted"}
                                                        </span>
                                                        <Button
                                                            type="button"
                                                            onClick={() => predictInspectionScore(side)}
                                                            disabled={details["Inspection Score"][side as keyof typeof details["Inspection Score"]].loading}
                                                            className="h-8 bg-blue-600 hover:bg-blue-700 text-white text-xs"
                                                        >
                                                            {details["Inspection Score"][side as keyof typeof details["Inspection Score"]].loading ? (
                                                                <RefreshCw className="h-3 w-3 animate-spin mr-1" />
                                                            ) : (
                                                                <Brain className="h-3 w-3 mr-1" />
                                                            )}
                                                            Predict
                                                        </Button>
                                                    </div>
                                                </div>
                                            ) : (
                                                <label className="cursor-pointer flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-white/40 rounded-2xl bg-white/10 backdrop-blur-md hover:bg-white/20 transition">
                                                    <Upload className="h-8 w-8 text-blue-500 mb-2" />
                                                    <span className="text-xs text-muted-foreground">
                                                        Upload {side.toLowerCase()} inspection photo
                                                    </span>
                                                    <input
                                                        ref={fileInputRefs[side as keyof typeof fileInputRefs]}
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={(e) => handleInspectionImageChange(side, e)}
                                                        className="hidden"
                                                    />
                                                </label>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Buttons */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                                <Button type="submit" className="h-14 w-full text-base font-semibold bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-xl shadow-md transition-colors">
                                    <DollarSign className="mr-2 h-5 w-5" />
                                    Predict Price
                                </Button>
                                <Button type="button" onClick={handleReset} variant="ghost" className="h-14 w-full text-base font-semibold text-foreground rounded-xl backdrop-blur-lg hover:bg-white/20 transition-colors">
                                    <RefreshCw className="mr-2 h-5 w-5" />
                                    Reset
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>

                {/* 3. Estimated Price with Save Button */}
                <Card className="backdrop-blur-xl bg-white/20 dark:bg-black/20 shadow-2xl border-white/30 dark:border-white/10 rounded-2xl">
                    <CardContent className="p-8 text-center">
                        <h2 className="text-2xl font-bold mb-4">Estimated Price</h2>
                        <div className="text-4xl font-extrabold text-green-500 mb-6">
                            {estimatedPrice !== null
                                ? `RM ${estimatedPrice.toLocaleString()}`
                                : "--"}
                        </div>

                        {estimatedPrice !== null && (
                            <Button
                                onClick={handleSaveToDB}
                                disabled={isSubmitting}
                                className="h-14 w-full text-base font-semibold text-foreground rounded-xl backdrop-blur-lg bg-transparent hover:bg-white/20 transition-colors"
                            >
                                {isSubmitting ? (
                                    <RefreshCw className="mr-2 h-5 w-5 animate-spin" />
                                ) : (
                                    <Save className="mr-2 h-5 w-5" />
                                )}
                                {isSubmitting ? 'Saving...' : 'Save to Database'}
                            </Button>
                        )}

                        {submitMessage && (
                            <div className={`text-sm font-medium ${submitMessage.includes('success') ? 'text-green-500' : 'text-red-500'
                                }`}>
                                {submitMessage}
                            </div>
                        )}
                    </CardContent>
                </Card>
                <div className="mb-12"></div>
            </div>
        </section>
    )
}