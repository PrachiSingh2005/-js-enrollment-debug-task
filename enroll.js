// enroll.js — Debugged, Validated, Hardened, and Tested

function calculateFee(price, discount, currentSeat = 11) {
  try {
    // Type validation
    if (isNaN(price) || isNaN(discount)) {
      throw new Error("Price and discount must be numbers");
    }

    // Range validation
    if (price <= 0) {
      throw new Error("Price must be positive");
    }

    if (discount < 0 || discount > 100) {
      throw new Error("Discount must be between 0 and 100");
    }

    // Valid calculation
    const discountedPrice = price - (price * discount / 100);

    // Early bird bonus
    if (currentSeat <= 10) {
      return {
        fee: discountedPrice,
        bonus: "Eligible for Early Bird Bonus!"
      };
    }

    return { fee: discountedPrice };

  } catch (err) {
    return { error: "Error: " + err.message };
  }
}


// -------------------- TEST SUITE --------------------

function runTests() {
  const tests = [
    {
      input: () => calculateFee(100, 20),
      expected: 80,
    },
    {
      input: () => calculateFee(500, 10, 5),
      expected: 450,
      bonus: "Eligible for Early Bird Bonus!"
    },
    {
      input: () => calculateFee(-50, 10),
      expectedError: "Error: Price must be positive"
    },
    {
      input: () => calculateFee(100, 150),
      expectedError: "Error: Discount must be between 0 and 100"
    },
    {
      input: () => calculateFee("free", 10),
      expectedError: "Error: Price and discount must be numbers"
    },
    {
      input: () => calculateFee(200, 0, 11),
      expected: 200
    }
  ];

  tests.forEach((t, index) => {
    const result = t.input();
    const testNum = `Test ${index + 1}`;

    let got;
    if (result.error) {
      got = result.error;
    } else if (result.bonus) {
      got = `${result.fee} + ${result.bonus}`;
    } else {
      got = result.fee;
    }

    let expected;
    if (t.expectedError) {
      expected = t.expectedError;
    } else if (t.bonus) {
      expected = `${t.expected} + ${t.bonus}`;
    } else {
      expected = t.expected;
    }

    const pass = got === expected ? "PASS" : "FAIL";

    console.log(`${testNum}: ${pass} | Expected: ${expected} | Got: ${got}`);
  });
}

runTests();
