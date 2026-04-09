#!/usr/bin/env node
/**
 * Demo Manifest Generator
 *
 * Scans static/videos/demos/ directory and generates a manifest JSON
 * that main.js can load to dynamically configure demo examples.
 *
 * Usage: node scripts/generate-demos-manifest.js
 *
 * Output: static/demos-manifest.json
 */

const fs = require('fs');
const path = require('path');

const DEMOS_DIR = path.join(__dirname, '..', 'static', 'videos', 'demos');
const OUTPUT_FILE = path.join(__dirname, '..', 'static', 'demos-manifest.json');

/**
 * Scan a demo directory and extract metadata
 */
function scanDemoDirectory(demoPath, demoId) {
  const demo = {
    id: demoId,
    prompt: '',
    totalSteps: 0,
    steps: [],
    textSteps: [],
    hasVideo: false,
    hasImages: false,
  };

  // Read prompt.txt
  const promptPath = path.join(demoPath, 'prompt.txt');
  if (fs.existsSync(promptPath)) {
    demo.prompt = fs.readFileSync(promptPath, 'utf-8').trim();
  }

  // Check for final.mp4
  const videoPath = path.join(demoPath, 'final.mp4');
  demo.hasVideo = fs.existsSync(videoPath);

  // Scan for step files to determine available steps
  const files = fs.readdirSync(demoPath);
  const stepPattern = /^step_(\d{3})_generated_text\.txt$/;
  const imagePattern = /^step_(\d{3})_early\.jpg$/;

  const textSteps = new Set();
  const imageSteps = new Set();

  files.forEach(file => {
    const textMatch = file.match(stepPattern);
    if (textMatch) {
      textSteps.add(parseInt(textMatch[1], 10));
    }

    const imageMatch = file.match(imagePattern);
    if (imageMatch) {
      imageSteps.add(parseInt(imageMatch[1], 10));
    }
  });

  // Sort steps numerically
  const sortedSteps = Array.from(textSteps).sort((a, b) => a - b);
  demo.steps = sortedSteps;
  demo.totalSteps = sortedSteps.length > 0 ? sortedSteps[sortedSteps.length - 1] + 1 : 50;
  demo.hasImages = imageSteps.size > 0;

  // Read text content for each step
  sortedSteps.forEach(step => {
    const textPath = path.join(demoPath, `step_${String(step).padStart(3, '0')}_generated_text.txt`);
    if (fs.existsSync(textPath)) {
      const text = fs.readFileSync(textPath, 'utf-8').trim();
      demo.textSteps.push({ step, text });
    }
  });

  return demo;
}

/**
 * Main function to generate the manifest
 */
function generateManifest() {
  console.log('Scanning demos directory:', DEMOS_DIR);

  if (!fs.existsSync(DEMOS_DIR)) {
    console.error('Error: Demos directory not found:', DEMOS_DIR);
    process.exit(1);
  }

  const entries = fs.readdirSync(DEMOS_DIR, { withFileTypes: true });
  const demoDirs = entries
    .filter(entry => entry.isDirectory() && entry.name.startsWith('demo'))
    .map(entry => entry.name)
    .sort((a, b) => {
      // Sort by numeric suffix (demo1, demo2, ..., demo10, demo11)
      const numA = parseInt(a.replace('demo', ''), 10);
      const numB = parseInt(b.replace('demo', ''), 10);
      return numA - numB;
    });

  console.log(`Found ${demoDirs.length} demo directories:`, demoDirs);

  const demos = [];

  demoDirs.forEach(demoDir => {
    const demoPath = path.join(DEMOS_DIR, demoDir);
    console.log(`Processing ${demoDir}...`);

    const demo = scanDemoDirectory(demoPath, demoDir);

    // Only include demos that have at least a prompt
    if (demo.prompt) {
      demos.push(demo);
      console.log(`  - Prompt: "${demo.prompt.substring(0, 50)}..."`);
      console.log(`  - Steps: ${demo.steps.length} (${demo.steps.join(', ')})`);
      console.log(`  - Has video: ${demo.hasVideo}`);
      console.log(`  - Has images: ${demo.hasImages}`);
    } else {
      console.log(`  - Skipped (no prompt.txt)`);
    }
  });

  const manifest = {
    version: 1,
    generated: new Date().toISOString(),
    basePath: 'static/videos/demos',
    demos,
  };

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(manifest, null, 2));
  console.log(`\nManifest written to: ${OUTPUT_FILE}`);
  console.log(`Total demos: ${demos.length}`);
}

generateManifest();
