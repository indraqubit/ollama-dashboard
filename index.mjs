#!/usr/bin/env node

import axios from 'axios';
import chalk from 'chalk';
import readline from 'readline';

const OLLAMA_BASE_URL = process.env.OLLAMA_BASE_URL || 'http://localhost:11434';

// API client
const ollamaAPI = axios.create({
  baseURL: OLLAMA_BASE_URL,
  timeout: 5000,
});

// Check if Ollama is running
async function checkConnection() {
  try {
    await ollamaAPI.get('/api/tags');
    return true;
  } catch (error) {
    return false;
  }
}

// Get list of models
async function getModels() {
  try {
    const response = await ollamaAPI.get('/api/tags');
    return response.data.models || [];
  } catch (error) {
    throw new Error('Failed to fetch models');
  }
}

// Pull a model
async function pullModel(modelName) {
  try {
    console.log(chalk.blue(`\nPulling ${modelName}...`));
    const response = await ollamaAPI.post('/api/pull', { name: modelName }, {
      timeout: 300000, // 5 min timeout for pulling
    });
    console.log(chalk.green(`✓ Successfully pulled ${modelName}`));
    return true;
  } catch (error) {
    console.log(chalk.red(`✗ Failed to pull ${modelName}`));
    return false;
  }
}

// Delete a model
async function deleteModel(modelName) {
  try {
    await ollamaAPI.delete(`/api/delete`, {
      data: { name: modelName },
    });
    console.log(chalk.green(`✓ Successfully deleted ${modelName}`));
    return true;
  } catch (error) {
    console.log(chalk.red(`✗ Failed to delete ${modelName}`));
    return false;
  }
}

// Format model info
function formatModel(model) {
  const sizeGB = (model.size / (1024 * 1024 * 1024)).toFixed(2);
  return {
    name: model.name,
    size: `${sizeGB} GB`,
    modified: new Date(model.modified_at).toLocaleDateString(),
  };
}

// Display models table
function displayModels(models) {
  if (models.length === 0) {
    console.log(chalk.yellow('No models found'));
    return;
  }

  console.log(chalk.cyan('\n╔════════════════════════════════════════════════════════════════╗'));
  console.log(chalk.cyan('║                      OLLAMA MODELS                              ║'));
  console.log(chalk.cyan('╠════════════════════════════════════════════════════════════════╣'));
  
  models.forEach((model, idx) => {
    const formatted = formatModel(model);
    const row = `║ ${(idx + 1).toString().padEnd(2)} │ ${formatted.name.padEnd(25)} │ ${formatted.size.padEnd(10)} │ ${formatted.modified}`;
    console.log(chalk.cyan(row.padEnd(66) + '║'));
  });
  
  console.log(chalk.cyan('╚════════════════════════════════════════════════════════════════╝\n'));
}

// Simple menu function to avoid readline issues
async function promptMenu() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) => {
    console.log('Select action:');
    console.log('1. View Models');
    console.log('2. Pull New Model');
    console.log('3. Delete Model');
    console.log('4. Exit');
    
    rl.question('\nEnter choice (1-4): ', (answer) => {
      rl.close();
      resolve(answer);
    });
  });
}

// Popular models list
const POPULAR_MODELS = [
  'llama2',
  'llama2-uncensored',
  'mistral',
  'neural-chat',
  'deepseek-coder:6.7b',
  'deepseek-coder:33b',
  'deepseek-r1:8b',
  'qwen2.5:7b',
  'qwen2.5-coder:7b',
  'gpt-oss:20b',
  'phi',
  'dolphin-mixtral',
  'openchat',
  'starling-lm',
  'Custom (enter name)',
];

// Get model name input
async function getModelInput(prompt) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) => {
    rl.question(prompt, (answer) => {
      rl.close();
      resolve(answer);
    });
  });
}

// Select model from suggestions
async function selectModel() {
  console.log('\nAvailable models:');
  POPULAR_MODELS.forEach((model, idx) => {
    console.log(`${(idx + 1).toString().padEnd(2)}. ${model}`);
  });

  const choice = await getModelInput('\nEnter choice (1-' + POPULAR_MODELS.length + '): ');
  const idx = parseInt(choice) - 1;

  if (idx >= 0 && idx < POPULAR_MODELS.length - 1) {
    return POPULAR_MODELS[idx];
  } else if (idx === POPULAR_MODELS.length - 1) {
    return await getModelInput('Enter model name: ');
  }
  return null;
}

// Main dashboard loop
async function dashboard() {
  const isConnected = await checkConnection();
  
  if (!isConnected) {
    console.log(chalk.red(`\n✗ Cannot connect to Ollama at ${OLLAMA_BASE_URL}`));
    console.log(chalk.yellow('Make sure Ollama is running: ollama serve\n'));
    process.exit(1);
  }

  console.log(chalk.green.bold('\n🦙 OLLAMA MODEL MANAGER\n'));

  let running = true;
  while (running) {
    try {
      const models = await getModels();
      displayModels(models);

      const choice = await promptMenu();

      if (choice === '4') {
        running = false;
        console.log(chalk.green('\n👋 Goodbye!\n'));
      } else if (choice === '2') {
        const modelName = await selectModel();
        if (modelName && modelName.trim()) {
          await pullModel(modelName.trim());
        }
      } else if (choice === '3') {
        if (models.length === 0) {
          console.log(chalk.yellow('No models to delete'));
          continue;
        }

        console.log('\nSelect model to delete:');
        models.forEach((m, idx) => {
          console.log(`${idx + 1}. ${m.name}`);
        });

        const modelIdx = await getModelInput('Enter choice: ');
        const idx = parseInt(modelIdx) - 1;

        if (idx >= 0 && idx < models.length) {
          const modelName = models[idx].name;
          const confirm = await getModelInput(`Delete ${modelName}? (y/n): `);

          if (confirm.toLowerCase() === 'y') {
            await deleteModel(modelName);
          }
        }
      }
    } catch (error) {
      console.log(chalk.red(`Error: ${error.message}`));
    }
  }
}

// Run dashboard
dashboard().catch(console.error);
