import React, { useState } from "react";

import LocationForm from "./LocationForm";
import HomestayForm from "./HomestayForm";
import DriverForm from "./DriverForm";
import HiddenPathForm from "./HiddenPathForm";

/**
 * Registration form switcher.
 *
 * The Registration page already lets the user pick a type (step 1) and passes it
 * in as `type` ("location" | "homestay" | "driver" | "hidden_path"), so in that
 * case we just render the matching form and show NO second dropdown.
 *
 * If this component is used somewhere without a `type`, it falls back to its own
 * "Choose Registration Type" dropdown.
 */
export default function RegistrationForm({ onSuccess, type }) {

    const [internalType, setInternalType] = useState("location");

    const hasType = typeof type === "string" && type !== "";

    const formType = hasType ? type : internalType;

    // DEBUG (remove once fixed): shows what the parent page actually sends.
    console.log("RegistrationForm -> type prop:", type, "| hasType:", hasType, "| formType:", formType);

    return (

        <div className="space-y-6">

            {!hasType && (

                <div>

                    <label className="block text-xs font-bold text-slate-500 mb-1">
                        Choose Registration Type
                    </label>

                    <select
                        value={internalType}
                        onChange={(e) => setInternalType(e.target.value)}
                        className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-orange-500"
                    >

                        <option value="location">
                            Location
                        </option>

                        <option value="homestay">
                            Homestay
                        </option>

                        <option value="driver">
                            Autorickshaw / Taxi Driver
                        </option>

                        <option value="hidden_path">
                            Hidden Path
                        </option>

                    </select>

                </div>

            )}

            {formType === "location" && (

                <LocationForm onSuccess={onSuccess} />

            )}

            {formType === "homestay" && (

                <HomestayForm onSuccess={onSuccess} />

            )}

            {formType === "driver" && (

                <DriverForm onSuccess={onSuccess} />

            )}

            {formType === "hidden_path" && (

                <HiddenPathForm onSuccess={onSuccess} />

            )}

        </div>

    );

}